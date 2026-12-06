"""Conversation history for CampusMate (V3 Chat History).

The store is dual-backend: SQLite by default, PostgreSQL (Supabase) whenever
``SUPABASE_DB_URL`` is configured. The public API is identical either way.

Design constraints this module deliberately satisfies:

* **Python is the source of truth.** The frontend is a stateless Streamlit
  Components v2 renderer, so nothing durable may live in React state.
* **Owner isolation is enforced twice.** Every query filters by ``owner_id``,
  and the PostgreSQL schema adds row-level security, so a missed filter still
  cannot cross accounts.
* **The SQLite database lives outside the repository.** The path defaults to
  ``%LOCALAPPDATA%\\CampusMate`` on Windows and ``~/.local/share/CampusMate``
  elsewhere, so transcript data can never be committed by accident.
* **Writes are event driven.** This module is only ever called on discrete
  events (assistant turn completion, new conversation, delete, switch). It is
  never called from the 0.15s Streamlit fragment tick.
* **Message identity is stable.** Messages carry an ``id`` and a ``kind`` so
  hidden quiz-internal traffic stays hidden across reloads, and so the frontend
  can stop using array indices as React keys.

The ``role`` and ``content`` keys are preserved byte-for-byte because
``backend.py`` reads ``message["role"]`` and ``message["content"]``
unconditionally. Extra columns exist only alongside those two.
"""

from __future__ import annotations

import json
import os
import sqlite3
import threading
import time
import uuid
from typing import Any, Iterable, Optional

import db_backend

__all__ = [
    "get_db_path",
    "initialize",
    "close",
    "create_conversation",
    "list_conversations",
    "get_conversation",
    "get_messages",
    "save_messages",
    "update_conversation",
    "delete_conversation",
    "delete_all_conversations",
    "conversation_count",
    "prune_conversations",
    "derive_title",
    "sanitize_message",
    "MAX_MESSAGE_CHARS",
    "DEFAULT_TITLE",
    "DEFAULT_KEEP",
    "VALID_ROLES",
    "KIND_CHAT",
    "KIND_QUIZ_INTERNAL",
    "PREVIEW_MAX_CHARS",
    "SIDEBAR_LIMIT",
    "MAX_ATTACHMENTS_PER_MESSAGE",
]


# ---------------------------------------------------------------------------
# Constants
# ---------------------------------------------------------------------------

VALID_ROLES = ("user", "assistant")
KIND_CHAT = "chat"
KIND_QUIZ_INTERNAL = "quiz_internal"
VALID_KINDS = (KIND_CHAT, KIND_QUIZ_INTERNAL)

DEFAULT_TITLE = "New chat"
DEFAULT_KEEP = 100

#: Titles are shown in a narrow sidebar column, so keep them short.
TITLE_MAX_CHARS = 48

#: Previews are subtitles, never full content. Deliberately short: the sidebar
#: list is re-sent to the browser on every 0.15s fragment tick, so the per-row
#: payload has to stay small.
PREVIEW_MAX_CHARS = 60

#: How many conversations are handed to the sidebar. The full history stays in
#: the database; the UI only ever renders a recent slice.
SIDEBAR_LIMIT = 50

#: Guards against an unbounded row if a future model returns something huge.
MAX_MESSAGE_CHARS = 200_000

#: The conversation's opening question is stored for future use (a V4 memory
#: summary, or a re-ask affordance) but is deliberately NOT sent to the
#: sidebar, because that payload is re-sent on every fragment tick.
FIRST_MESSAGE_MAX_CHARS = 4_000

#: Attachment *metadata* is persisted; the file body never is. These caps keep
#: a pathological payload from bloating the store.
MAX_ATTACHMENTS_PER_MESSAGE = 5
MAX_ATTACHMENT_BYTES = 50 * 1024 * 1024


_SCHEMA = """
CREATE TABLE IF NOT EXISTS conversations (
    id            TEXT    PRIMARY KEY,
    owner_id      TEXT    NOT NULL,
    title         TEXT    NOT NULL,
    preview       TEXT    NOT NULL DEFAULT '',
    first_message TEXT    NOT NULL DEFAULT '',
    created_at    INTEGER NOT NULL,
    updated_at    INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS messages (
    conversation_id TEXT    NOT NULL,
    idx             INTEGER NOT NULL,
    id              TEXT    NOT NULL,
    role            TEXT    NOT NULL,
    content         TEXT    NOT NULL,
    ts              INTEGER NOT NULL,
    kind            TEXT    NOT NULL DEFAULT 'chat',
    attachments     TEXT    NOT NULL DEFAULT '[]',
    PRIMARY KEY (conversation_id, idx),
    FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS ix_conversations_owner_updated
    ON conversations(owner_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS ix_messages_conversation
    ON messages(conversation_id);
"""


# ---------------------------------------------------------------------------
# Database location and connections
# ---------------------------------------------------------------------------

_local = threading.local()


def get_db_path() -> str:
    """Return the absolute path of the SQLite history database.

    Lives outside the repository by default. ``CAMPUSMATE_HISTORY_DB`` overrides
    it, which is what the tests use. PostgreSQL deployments ignore this path;
    it is still returned so callers have a stable identifier.
    """

    return db_backend.default_sqlite_path()


def close() -> None:
    """Close this thread's connections. Safe to call repeatedly."""

    db_backend.close_sqlite()

    connection = getattr(_local, "connection", None)
    if connection is not None:
        try:
            connection.close()
        except sqlite3.Error:
            pass
    _local.connection = None
    _local.schema_ready_for = None


def _connect() -> sqlite3.Connection:
    """Raw SQLite connection, kept for diagnostics and legacy tests.

    Application code goes through :func:`_db`, which is owner-scoped and works
    on either backend. This helper deliberately only ever opens SQLite.
    """

    path = get_db_path()
    connection = getattr(_local, "connection", None)

    if connection is not None:
        try:
            connection.execute("SELECT 1")
            return connection
        except sqlite3.Error:
            try:
                connection.close()
            except sqlite3.Error:
                pass
            _local.connection = None

    os.makedirs(os.path.dirname(path), exist_ok=True)
    connection = sqlite3.connect(path, timeout=10.0, check_same_thread=False)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA journal_mode = WAL")
    connection.execute("PRAGMA synchronous = NORMAL")
    connection.execute("PRAGMA foreign_keys = ON")
    _local.connection = connection

    # A brand new connection has no schema yet, so drop the memo below.
    _local.schema_ready_for = None

    return connection


def _db(owner_id: Optional[str] = None):
    """Owner-scoped connection on the active backend."""

    return db_backend.connect(owner_id, sqlite_path=get_db_path())


def initialize() -> str:
    """Create the schema if needed. Safe to call repeatedly.

    On SQLite this keeps the per-thread memo the fragment tick relies on. On
    PostgreSQL it creates tables, indexes, grants, and RLS policies once per
    process and then probes cheaply.
    """

    path = get_db_path()
    db_backend.initialize_schema(path)
    _local.schema_ready_for = path
    return path


# ---------------------------------------------------------------------------
# Sanitizing
# ---------------------------------------------------------------------------


def _now_ms() -> int:
    return int(time.time() * 1000)


def _clean_text(value: Any) -> str:
    if value is None:
        return ""
    if not isinstance(value, str):
        value = str(value)
    return value


def derive_title(text: Any, max_chars: int = TITLE_MAX_CHARS) -> str:
    """Derive a concise conversation title from the first user message.

    Collapses whitespace, strips markdown decoration, and truncates on a word
    boundary so titles never end mid-word in the narrow sidebar column.
    """

    cleaned = _clean_text(text).strip()

    if not cleaned:
        return DEFAULT_TITLE

    # A first line only: multi-line prompts should not produce a tall title.
    cleaned = cleaned.splitlines()[0].strip()
    cleaned = " ".join(cleaned.split())

    # Drop leading markdown/punctuation noise such as "## ", "**", "> ".
    cleaned = cleaned.lstrip("#*> ").strip()

    if not cleaned:
        return DEFAULT_TITLE

    if len(cleaned) <= max_chars:
        return cleaned

    clipped = cleaned[: max_chars + 1]
    if " " in clipped:
        clipped = clipped[: clipped.rfind(" ")]
    clipped = clipped.rstrip(" ,;:-")

    if len(clipped) < 12:
        # Very short words only: fall back to a hard cut rather than an
        # unusably short title.
        clipped = cleaned[:max_chars].rstrip()

    return (clipped or DEFAULT_TITLE)[:max_chars]


def _derive_preview(text: Any, max_chars: int = PREVIEW_MAX_CHARS) -> str:
    cleaned = " ".join(_clean_text(text).split())
    if len(cleaned) <= max_chars:
        return cleaned
    return cleaned[: max_chars - 1].rstrip() + "…"


def _load_attachments(raw: Any) -> list[dict]:
    """Parse the stored attachments column, tolerating any damage.

    Returns an empty list rather than raising: losing attachment metadata is
    harmless, while an exception here would make the whole conversation
    unopenable.
    """

    if not isinstance(raw, str) or not raw.strip():
        return []

    try:
        parsed = json.loads(raw)
    except (ValueError, TypeError):
        return []

    return _sanitize_attachments(parsed)


def _sanitize_attachments(raw: Any) -> list[dict]:
    """Keep attachment *metadata* only: name, type, size.

    The uploaded file body is deliberately never written to the history
    database. It is forwarded to Gemini for the current request and dropped;
    persisting it would turn the history store into a document archive and
    would persist user files without their consent. Anything unexpected is
    discarded rather than coerced, so a malformed entry can never smuggle
    content through this field.
    """

    if not isinstance(raw, (list, tuple)):
        return []

    cleaned: list[dict] = []

    for item in raw:
        if not isinstance(item, dict):
            continue

        name = item.get("name")
        if not isinstance(name, str) or not name.strip():
            continue

        name = name.strip()[:200]

        mime = item.get("type")
        if not isinstance(mime, str) or not mime.strip():
            mime = "application/octet-stream"
        mime = mime.strip()[:100]

        size = item.get("size")
        if not isinstance(size, int) or isinstance(size, bool) or size < 0:
            continue
        size = min(size, MAX_ATTACHMENT_BYTES)

        cleaned.append({"name": name, "type": mime, "size": size})

        if len(cleaned) >= MAX_ATTACHMENTS_PER_MESSAGE:
            break

    return cleaned


def sanitize_message(raw: Any, fallback_ts: Optional[int] = None) -> Optional[dict]:
    """Coerce one stored/loaded message into a safe dict, or drop it.

    This is the single guard that keeps malformed history from reaching
    ``backend.py``, which reads ``message["role"]`` and ``message["content"]``
    without any tolerance. Anything unusable is dropped rather than repaired,
    because a repaired message could silently corrupt Gemini context.
    """

    if not isinstance(raw, dict):
        return None

    role = raw.get("role")
    if role not in VALID_ROLES:
        return None

    content = raw.get("content")
    if not isinstance(content, str):
        return None

    if not content.strip():
        return None

    if len(content) > MAX_MESSAGE_CHARS:
        content = content[:MAX_MESSAGE_CHARS]

    kind = raw.get("kind")
    if kind not in VALID_KINDS:
        kind = KIND_CHAT

    ts = raw.get("ts")
    if not isinstance(ts, int) or ts <= 0:
        ts = fallback_ts if isinstance(fallback_ts, int) else _now_ms()

    message_id = raw.get("id")
    if not isinstance(message_id, str) or not message_id:
        message_id = uuid.uuid4().hex

    return {
        "id": message_id,
        "role": role,
        "content": content,
        "ts": ts,
        "kind": kind,
        "attachments": _sanitize_attachments(raw.get("attachments")),
    }


def _sanitize_all(messages: Any) -> list[dict]:
    if not isinstance(messages, (list, tuple)):
        return []

    cleaned: list[dict] = []
    for raw in messages:
        item = sanitize_message(raw)
        if item is not None:
            cleaned.append(item)

    return cleaned


def _to_backend_shape(message: dict) -> dict:
    """Strip to exactly the two keys ``backend.py`` needs.

    Keeps the persisted payload minimal and makes it impossible for extra
    metadata to reach Gemini.
    """

    return {"role": message["role"], "content": message["content"]}


# ---------------------------------------------------------------------------
# Conversation CRUD
# ---------------------------------------------------------------------------

def create_conversation(
    owner_id: str,
    conversation_id: Optional[str] = None,
    title: str = DEFAULT_TITLE,
) -> str:
    """Create an empty conversation row and return its id."""

    initialize()
    now = _now_ms()
    new_id = conversation_id or uuid.uuid4().hex

    with _db(owner_id) as connection:
        connection.execute(
            """
            INSERT INTO conversations
                (id, owner_id, title, preview, first_message, created_at, updated_at)
            VALUES (?, ?, ?, '', '', ?, ?)
            """,
            (new_id, owner_id, title, now, now),
        )
        connection.commit()

    return new_id


def list_conversations(owner_id: str, limit: int = DEFAULT_KEEP) -> list[dict]:
    """Return conversation metadata, newest activity first."""

    initialize()

    with _db(owner_id) as connection:
        rows = connection.execute(
            """
            SELECT c.id, c.title, c.preview, c.created_at, c.updated_at,
                   (SELECT COUNT(*) FROM messages m WHERE m.conversation_id = c.id)
                       AS message_count
            FROM conversations c
            WHERE c.owner_id = ?
            ORDER BY c.updated_at DESC, c.created_at DESC
            LIMIT ?
            """,
            (owner_id, max(1, int(limit))),
        ).fetchall()

    return [
        {
            "id": row["id"],
            "title": row["title"],
            "preview": row["preview"],
            "createdAt": row["created_at"],
            "updatedAt": row["updated_at"],
            "messageCount": row["message_count"],
        }
        for row in rows
    ]


def get_conversation(owner_id: str, conversation_id: str) -> Optional[dict]:
    """Return one conversation's metadata, or None if absent/not owned."""

    if not conversation_id:
        return None

    initialize()

    with _db(owner_id) as connection:
        row = connection.execute(
            """
            SELECT id, title, preview, created_at, updated_at,
                   (SELECT COUNT(*) FROM messages m WHERE m.conversation_id = c.id)
                       AS message_count
            FROM conversations c
            WHERE c.id = ? AND c.owner_id = ?
            """,
            (conversation_id, owner_id),
        ).fetchone()

    if row is None:
        return None

    return {
        "id": row["id"],
        "title": row["title"],
        "preview": row["preview"],
        "createdAt": row["created_at"],
        "updatedAt": row["updated_at"],
        "messageCount": row["message_count"],
    }


def get_messages(owner_id: str, conversation_id: str) -> list[dict]:
    """Return a conversation's messages in order.

    Malformed rows are dropped rather than returned, so a damaged row can never
    reach ``backend.py`` and raise ``KeyError`` on every subsequent request.
    """

    if not conversation_id:
        return []

    initialize()

    # Ownership is verified in the same query so a conversation belonging to
    # another owner is never read. PostgreSQL RLS enforces the same rule again.
    with _db(owner_id) as connection:
        rows = connection.execute(
            """
            SELECT m.id, m.role, m.content, m.ts, m.kind, m.attachments
            FROM messages m
            JOIN conversations c ON c.id = m.conversation_id
            WHERE m.conversation_id = ? AND c.owner_id = ?
            ORDER BY m.idx ASC
            """,
            (conversation_id, owner_id),
        ).fetchall()

    messages: list[dict] = []
    for row in rows:
        item = sanitize_message(
            {
                "id": row["id"],
                "role": row["role"],
                "content": row["content"],
                "ts": row["ts"],
                "kind": row["kind"],
                # Parsed defensively: a hand-edited or partially written
                # column must not be able to break loading the conversation.
                "attachments": _load_attachments(row["attachments"]),
            }
        )
        if item is not None:
            messages.append(item)

    return messages


def save_messages(owner_id: str, conversation_id: str, messages: Any) -> int:
    """Replace a conversation's messages wholesale. Returns the row count.

    A full replace keeps the stored transcript exactly in step with the live
    array, which is what prevents ordering drift after a switch or a delete.
    """

    if not conversation_id:
        return 0

    initialize()
    cleaned = _sanitize_all(messages)
    now = _now_ms()

    with _db(owner_id) as connection:
        with connection.transaction():
            owned = connection.execute(
                "SELECT 1 FROM conversations WHERE id = ? AND owner_id = ?",
                (conversation_id, owner_id),
            ).fetchone()

            if owned is None:
                return 0

            connection.execute(
                "DELETE FROM messages WHERE conversation_id = ?",
                (conversation_id,),
            )

            if cleaned:
                connection.executemany(
                    """
                    INSERT INTO messages
                        (conversation_id, idx, id, role, content, ts, kind, attachments)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    [
                        (
                            conversation_id,
                            index,
                            item["id"],
                            item["role"],
                            item["content"],
                            item["ts"],
                            item["kind"],
                            json.dumps(item["attachments"], ensure_ascii=False),
                        )
                        for index, item in enumerate(cleaned)
                    ],
                )

            connection.execute(
                "UPDATE conversations SET updated_at = ? WHERE id = ?",
                (now, conversation_id),
            )

    return len(cleaned)


def update_conversation(
    owner_id: str,
    conversation_id: str,
    title: Optional[str] = None,
    preview: Optional[str] = None,
    first_message: Optional[str] = None,
    touch: bool = True,
) -> bool:
    """Patch conversation metadata. Returns False if not found or not owned."""

    if not conversation_id:
        return False

    initialize()

    assignments: list[str] = []
    params: list[Any] = []

    if title is not None:
        assignments.append("title = ?")
        params.append(derive_title(title) if title == DEFAULT_TITLE else title)
    if preview is not None:
        assignments.append("preview = ?")
        params.append(_derive_preview(preview))
    if first_message is not None:
        assignments.append("first_message = ?")
        params.append(
            _clean_text(first_message)[:FIRST_MESSAGE_MAX_CHARS]
        )
    if touch:
        assignments.append("updated_at = ?")
        params.append(_now_ms())

    if not assignments:
        return False

    params.extend([conversation_id, owner_id])

    with _db(owner_id) as connection:
        result = connection.execute(
            f"""
            UPDATE conversations
            SET {", ".join(assignments)}
            WHERE id = ? AND owner_id = ?
            """,
            params,
        )
        connection.commit()

    return result.rowcount > 0


def delete_conversation(owner_id: str, conversation_id: str) -> bool:
    """Delete one conversation. Messages go with it via ``ON DELETE CASCADE``."""

    if not conversation_id:
        return False

    initialize()

    with _db(owner_id) as connection:
        result = connection.execute(
            "DELETE FROM conversations WHERE id = ? AND owner_id = ?",
            (conversation_id, owner_id),
        )
        connection.commit()

    return result.rowcount > 0


def delete_all_conversations(owner_id: str) -> int:
    """Delete every conversation owned by ``owner_id``. Returns rows removed.

    Only conversations and their cascaded messages are touched. Long-term
    memories live in a separate table and are deliberately never deleted here.
    """

    if not owner_id:
        return 0

    initialize()

    with _db(owner_id) as connection:
        result = connection.execute(
            "DELETE FROM conversations WHERE owner_id = ?",
            (owner_id,),
        )
        connection.commit()

    return result.rowcount or 0


def conversation_count(owner_id: str) -> int:
    initialize()

    with _db(owner_id) as connection:
        row = connection.execute(
            "SELECT COUNT(*) AS n FROM conversations WHERE owner_id = ?",
            (owner_id,),
        ).fetchone()

    return int(row["n"]) if row else 0


def prune_conversations(owner_id: str, keep: int = DEFAULT_KEEP) -> int:
    """Keep only the ``keep`` most recent conversations. Returns rows removed.

    This is an explicit maintenance operation. It is deliberately *not* called
    from the sidebar refresh path any more: display limits must never become
    silent data deletion.
    """

    if keep <= 0:
        return 0

    initialize()

    with _db(owner_id) as connection:
        result = connection.execute(
            """
            DELETE FROM conversations
            WHERE owner_id = ?
              AND id NOT IN (
                  SELECT id FROM conversations
                  WHERE owner_id = ?
                  ORDER BY updated_at DESC, created_at DESC
                  LIMIT ?
              )
            """,
            (owner_id, owner_id, keep),
        )
        connection.commit()

    return result.rowcount or 0


def reconcile_legacy(owner_id: str, verified_email: str | None = None) -> dict:
    """Safely re-home pre-``sub`` history without ever guessing ownership.

    Rules:
      * Rows stored as ``google:<verified_email>`` are claimed ONLY when the
        signed-in, verified Google email matches that legacy owner exactly.
        Never by pattern, never for another account.
      * Every remaining non-``google:`` (shared/default) owner is moved into a
        ``quarantine:`` scope so it can never surface in anyone's history.
        Quarantined rows are preserved in full; nothing is deleted and no id,
        message, or attachment changes.
      * Other users' ``google:<other-email>`` rows are left untouched.

    This one operation runs with administrative scope because it must move rows
    between owners. It only rewrites ``owner_id``; it never reads message bodies
    and never deletes anything.

    Returns ``{"claimed": n, "quarantined": m}``.
    """

    initialize()

    claimed = 0
    quarantined = 0

    legacy_email_owner = (
        f"google:{verified_email.strip().lower()}"
        if verified_email and verified_email.strip()
        else None
    )

    with _db(None) as connection:
        if legacy_email_owner and legacy_email_owner != owner_id:
            result = connection.execute(
                "UPDATE conversations SET owner_id = ? WHERE owner_id = ?",
                (owner_id, legacy_email_owner),
            )
            claimed = result.rowcount or 0

        result = connection.execute(
            """
            UPDATE conversations
            SET owner_id = 'quarantine:' || owner_id
            WHERE owner_id NOT LIKE 'google:%'
              AND owner_id NOT LIKE 'quarantine:%'
            """
        )
        quarantined = result.rowcount or 0

        connection.commit()

    return {"claimed": claimed, "quarantined": quarantined}
