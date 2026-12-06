"""Persistent long-term memory storage for CampusMate V4.

Uses the same SQLite database as conversation history, but keeps
memories in their own table.

Memory bodies are text only. No uploaded file contents are stored here.
"""

from __future__ import annotations

import sqlite3
import time
import uuid

import conversation_store
import db_backend


__all__ = [
    "initialize",
    "add_memory",
    "list_memories",
    "get_memory",
    "update_memory",
    "delete_memory",
    "clear_memories",
    "reconcile_legacy",
]


# ---------------------------------------------------------------------------
# Constants
# ---------------------------------------------------------------------------

VALID_CATEGORIES = (
    "personal",
    "education",
    "technical",
    "goals",
    "preferences",
    "important",
)

MAX_MEMORY_CHARS = 2_000
MAX_CATEGORY_CHARS = 50
MAX_SOURCE_CHARS = 100


_SCHEMA = """
CREATE TABLE IF NOT EXISTS memories (
    id          TEXT PRIMARY KEY,
    owner_id    TEXT NOT NULL,
    category    TEXT NOT NULL,
    content     TEXT NOT NULL,
    source      TEXT NOT NULL DEFAULT 'user',
    created_at  INTEGER NOT NULL,
    updated_at  INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_memories_owner_updated
    ON memories(owner_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS ix_memories_owner_category
    ON memories(owner_id, category);
"""


# ---------------------------------------------------------------------------
# Database
# ---------------------------------------------------------------------------

def initialize() -> str:
    """Create the memory table if it does not already exist."""

    path = conversation_store.get_db_path()
    db_backend.initialize_schema(path)
    return path


def _db(owner_id: str | None = None):
    """Owner-scoped connection on the active backend."""

    return db_backend.connect(
        owner_id,
        sqlite_path=conversation_store.get_db_path(),
    )


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _now_ms() -> int:
    return int(time.time() * 1000)


def _clean_text(value) -> str:
    if value is None:
        return ""

    if not isinstance(value, str):
        value = str(value)

    return " ".join(value.split()).strip()


def _clean_category(category) -> str:
    category = _clean_text(category).lower()

    if category not in VALID_CATEGORIES:
        return "important"

    return category


def _clean_source(source) -> str:
    source = _clean_text(source)

    if not source:
        source = "user"

    return source[:MAX_SOURCE_CHARS]


# ---------------------------------------------------------------------------
# CRUD

def add_memory(
    owner_id: str,
    content: str,
    category: str = "important",
    source: str = "user",
) -> str | None:
    """Add one memory and return its id.

    Returns None when the memory content is empty.
    """

    owner_id = _clean_text(owner_id)
    content = _clean_text(content)

    if not owner_id or not content:
        return None

    content = content[:MAX_MEMORY_CHARS]
    category = _clean_category(category)
    source = _clean_source(source)

    memory_id = uuid.uuid4().hex
    now = _now_ms()

    initialize()

    with _db(owner_id) as connection:
        connection.execute(
            """
            INSERT INTO memories
                (id, owner_id, category, content, source, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (
                memory_id,
                owner_id,
                category,
                content,
                source,
                now,
                now,
            ),
        )
        connection.commit()

    return memory_id


def list_memories(
    owner_id: str,
    category: str | None = None,
    limit: int = 100,
) -> list[dict]:
    """Return memories belonging to the owner."""

    owner_id = _clean_text(owner_id)

    if not owner_id:
        return []

    initialize()

    with _db(owner_id) as connection:
        if category:
            category = _clean_category(category)

            rows = connection.execute(
                """
                SELECT id, category, content, source, created_at, updated_at
                FROM memories
                WHERE owner_id = ? AND category = ?
                ORDER BY updated_at DESC
                LIMIT ?
                """,
                (owner_id, category, max(1, int(limit))),
            ).fetchall()
        else:
            rows = connection.execute(
                """
                SELECT id, category, content, source, created_at, updated_at
                FROM memories
                WHERE owner_id = ?
                ORDER BY updated_at DESC
                LIMIT ?
                """,
                (owner_id, max(1, int(limit))),
            ).fetchall()

    return [
        {
            "id": row["id"],
            "category": row["category"],
            "content": row["content"],
            "source": row["source"],
            "createdAt": row["created_at"],
            "updatedAt": row["updated_at"],
        }
        for row in rows
    ]


def get_memory(
    owner_id: str,
    memory_id: str,
) -> dict | None:
    """Return one memory if it belongs to the owner."""

    owner_id = _clean_text(owner_id)
    memory_id = _clean_text(memory_id)

    if not owner_id or not memory_id:
        return None

    initialize()

    with _db(owner_id) as connection:
        row = connection.execute(
            """
            SELECT id, category, content, source, created_at, updated_at
            FROM memories
            WHERE id = ? AND owner_id = ?
            """,
            (memory_id, owner_id),
        ).fetchone()

    if row is None:
        return None

    return {
        "id": row["id"],
        "category": row["category"],
        "content": row["content"],
        "source": row["source"],
        "createdAt": row["created_at"],
        "updatedAt": row["updated_at"],
    }


def update_memory(
    owner_id: str,
    memory_id: str,
    content: str | None = None,
    category: str | None = None,
) -> bool:
    """Update an existing memory."""

    owner_id = _clean_text(owner_id)
    memory_id = _clean_text(memory_id)

    if not owner_id or not memory_id:
        return False

    assignments = []
    params = []

    if content is not None:
        content = _clean_text(content)

        if not content:
            return False

        assignments.append("content = ?")
        params.append(content[:MAX_MEMORY_CHARS])

    if category is not None:
        assignments.append("category = ?")
        params.append(_clean_category(category))

    if not assignments:
        return False

    assignments.append("updated_at = ?")
    params.append(_now_ms())

    params.extend([memory_id, owner_id])

    initialize()

    with _db(owner_id) as connection:
        result = connection.execute(
            f"""
            UPDATE memories
            SET {", ".join(assignments)}
            WHERE id = ? AND owner_id = ?
            """,
            params,
        )
        connection.commit()

    return result.rowcount > 0


def delete_memory(
    owner_id: str,
    memory_id: str,
) -> bool:
    """Delete one memory."""

    owner_id = _clean_text(owner_id)
    memory_id = _clean_text(memory_id)

    if not owner_id or not memory_id:
        return False

    initialize()

    with _db(owner_id) as connection:
        result = connection.execute(
            """
            DELETE FROM memories
            WHERE id = ? AND owner_id = ?
            """,
            (memory_id, owner_id),
        )
        connection.commit()

    return result.rowcount > 0


def clear_memories(owner_id: str) -> int:
    """Delete every memory belonging to the owner."""

    owner_id = _clean_text(owner_id)

    if not owner_id:
        return 0

    initialize()

    with _db(owner_id) as connection:
        result = connection.execute(
            """
            DELETE FROM memories
            WHERE owner_id = ?
            """,
            (owner_id,),
        )
        connection.commit()

    return result.rowcount or 0


def reconcile_legacy(owner_id: str, verified_email: str | None = None) -> dict:
    """Memory analogue of ``conversation_store.reconcile_legacy``.

    Exact verified-email match is claimed; shared/default scopes are moved to
    ``quarantine:``; other users are untouched. Nothing is deleted. This runs
    with administrative scope because it must move rows between owners.
    """

    owner_id = _clean_text(owner_id)

    if not owner_id:
        return {"claimed": 0, "quarantined": 0}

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
                "UPDATE memories SET owner_id = ? WHERE owner_id = ?",
                (owner_id, legacy_email_owner),
            )
            claimed = result.rowcount or 0

        result = connection.execute(
            """
            UPDATE memories
            SET owner_id = 'quarantine:' || owner_id
            WHERE owner_id NOT LIKE 'google:%'
              AND owner_id NOT LIKE 'quarantine:%'
            """
        )
        quarantined = result.rowcount or 0

        connection.commit()

    return {"claimed": claimed, "quarantined": quarantined}
