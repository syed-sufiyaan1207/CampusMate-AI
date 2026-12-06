"""Dual SQLite/PostgreSQL storage backend for CampusMate.

SQLite stays the default local store so the app keeps working with no external
service. When ``SUPABASE_DB_URL`` (or ``DATABASE_URL`` / ``CAMPUSMATE_PG_URL``)
is configured, every durable read and write goes to PostgreSQL instead.

PostgreSQL safety model
-----------------------
Supabase is a shared database, so owner isolation must not depend on the
application remembering a ``WHERE owner_id = ?`` clause. The tables therefore
carry row-level security policies, and every store call opens a connection
scoped to one Google subject:

    SET ROLE authenticated;
    SELECT set_config('request.jwt.claims', '{"sub": "..."}', false);

The policies compare ``owner_id`` with ``'google:' || sub``. A query that
forgets an owner filter still cannot read or write another user's rows.

The connecting role (Supabase ``postgres``) is only used for schema setup and
for the one deliberate cross-owner operation, legacy reconciliation.
"""

from __future__ import annotations

import json
import os
import sqlite3
import threading
from contextlib import contextmanager
from typing import Any, Iterator
from urllib.parse import quote, unquote, urlsplit, urlunsplit

__all__ = [
    "backend_name",
    "close_sqlite",
    "connect",
    "default_sqlite_path",
    "get_dsn",
    "initialize_schema",
    "is_postgres",
    "redact_dsn",
    "reset_for_tests",
    "using_postgres",
]


# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

PG_DSN_ENV_VARS = (
    "SUPABASE_DB_URL",
    "DATABASE_URL",
    "CAMPUSMATE_PG_URL",
)

_TRUTHY = {"1", "true", "yes", "on"}

_local = threading.local()
_schema_lock = threading.Lock()
_schema_ready: set[tuple[str, str]] = set()
_working_dsn: str | None = None


def _setting(name: str) -> str:
    """Read a setting from the environment, then (lazily) Streamlit secrets."""

    value = os.environ.get(name, "").strip()
    if value:
        return value

    try:
        import streamlit as st

        return str(st.secrets.get(name, "") or "").strip()
    except Exception:
        return ""


def get_dsn() -> str:
    for name in PG_DSN_ENV_VARS:
        value = _setting(name)
        if value:
            return value
    return ""


def force_sqlite() -> bool:
    return os.environ.get("CAMPUSMATE_FORCE_SQLITE", "").strip().lower() in _TRUTHY


def using_postgres() -> bool:
    return bool(get_dsn()) and not force_sqlite()


def is_postgres() -> bool:
    """Alias kept short for call sites."""

    return using_postgres()


def backend_name() -> str:
    return "postgres" if using_postgres() else "sqlite"


def redact_dsn(dsn: str) -> str:
    """Return a log-safe DSN: no password, no query credentials."""

    if not dsn:
        return "<empty>"

    try:
        parsed = urlsplit(dsn)
        host = parsed.hostname or "<host>"
        port = f":{parsed.port}" if parsed.port else ""
        user = unquote(parsed.username or "")
        user_part = f"{user}@" if user else ""
        return f"{parsed.scheme or 'postgresql'}://{user_part}{host}{port}{parsed.path or ''}"
    except Exception:
        return "<unparseable postgres dsn>"


def default_sqlite_path() -> str:
    override = os.environ.get("CAMPUSMATE_HISTORY_DB", "").strip()
    if override:
        return os.path.abspath(override)

    if os.name == "nt":
        base = os.environ.get("LOCALAPPDATA") or os.path.expanduser("~")
    else:
        base = os.environ.get(
            "XDG_DATA_HOME",
            os.path.join(os.path.expanduser("~"), ".local", "share"),
        )

    return os.path.join(base, "CampusMate", "campusmate_history.db")


# ---------------------------------------------------------------------------
# Schema
# ---------------------------------------------------------------------------

SQLITE_SCHEMA = """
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


POSTGRES_SCHEMA = """
CREATE TABLE IF NOT EXISTS conversations (
    id            TEXT   PRIMARY KEY,
    owner_id      TEXT   NOT NULL,
    title         TEXT   NOT NULL,
    preview       TEXT   NOT NULL DEFAULT '',
    first_message TEXT   NOT NULL DEFAULT '',
    created_at    BIGINT NOT NULL,
    updated_at    BIGINT NOT NULL
);

CREATE TABLE IF NOT EXISTS messages (
    conversation_id TEXT   NOT NULL
        REFERENCES conversations(id) ON DELETE CASCADE,
    idx             INTEGER NOT NULL,
    id              TEXT   NOT NULL,
    role            TEXT   NOT NULL,
    content         TEXT   NOT NULL,
    ts              BIGINT NOT NULL,
    kind            TEXT   NOT NULL DEFAULT 'chat',
    attachments     TEXT   NOT NULL DEFAULT '[]',
    PRIMARY KEY (conversation_id, idx)
);

CREATE INDEX IF NOT EXISTS ix_conversations_owner_updated
    ON conversations(owner_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS ix_messages_conversation
    ON messages(conversation_id);

CREATE TABLE IF NOT EXISTS memories (
    id          TEXT   PRIMARY KEY,
    owner_id    TEXT   NOT NULL,
    category    TEXT   NOT NULL,
    content     TEXT   NOT NULL,
    source      TEXT   NOT NULL DEFAULT 'user',
    created_at  BIGINT NOT NULL,
    updated_at  BIGINT NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_memories_owner_updated
    ON memories(owner_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS ix_memories_owner_category
    ON memories(owner_id, category);
"""


_OWNER_CLAIM = (
    "'google:' || coalesce("
    "nullif(current_setting('request.jwt.claims', true), '')"
    "::jsonb ->> 'sub', '')"
)

POSTGRES_RLS = f"""
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS conversations_owner_isolation ON conversations;
CREATE POLICY conversations_owner_isolation ON conversations
    FOR ALL
    USING (owner_id = {_OWNER_CLAIM})
    WITH CHECK (owner_id = {_OWNER_CLAIM});

DROP POLICY IF EXISTS messages_owner_isolation ON messages;
CREATE POLICY messages_owner_isolation ON messages
    FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM conversations c
            WHERE c.id = messages.conversation_id
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM conversations c
            WHERE c.id = messages.conversation_id
        )
    );

DROP POLICY IF EXISTS memories_owner_isolation ON memories;
CREATE POLICY memories_owner_isolation ON memories
    FOR ALL
    USING (owner_id = {_OWNER_CLAIM})
    WITH CHECK (owner_id = {_OWNER_CLAIM});
"""

POSTGRES_GRANTS = """
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE
    ON conversations, messages, memories TO authenticated;
"""


def _split_sql(script: str) -> Iterator[str]:
    """Split a SQL script on semicolons, respecting quotes and dollar blocks."""

    buffer: list[str] = []
    in_single = False
    dollar_tag: str | None = None
    index = 0
    length = len(script)

    while index < length:
        char = script[index]

        if dollar_tag is not None:
            if script.startswith(dollar_tag, index):
                buffer.append(dollar_tag)
                index += len(dollar_tag)
                dollar_tag = None
                continue
            buffer.append(char)
            index += 1
            continue

        if in_single:
            buffer.append(char)
            if char == "'":
                if index + 1 < length and script[index + 1] == "'":
                    buffer.append("'")
                    index += 2
                    continue
                in_single = False
            index += 1
            continue

        if char == "'":
            in_single = True
            buffer.append(char)
            index += 1
            continue

        if char == "$":
            end = script.find("$", index + 1)
            if end != -1:
                tag = script[index : end + 1]
                inner = tag[1:-1]
                if not inner or inner.replace("_", "").isalnum():
                    dollar_tag = tag
                    buffer.append(tag)
                    index = end + 1
                    continue

        if char == ";":
            statement = "".join(buffer).strip()
            if statement:
                yield statement
            buffer = []
            index += 1
            continue

        buffer.append(char)
        index += 1

    tail = "".join(buffer).strip()
    if tail:
        yield tail


# ---------------------------------------------------------------------------
# Connection wrappers
# ---------------------------------------------------------------------------


class _Connection:
    dialect = "sqlite"

    def __init__(self, raw: Any, *, close_on_release: bool = False):
        self.raw = raw
        self.close_on_release = close_on_release

    # -- query API used by the stores ------------------------------------

    def execute(self, sql: str, params: Any = None):
        if params is None:
            return self.raw.execute(sql)
        return self.raw.execute(sql, params)

    def executemany(self, sql: str, seq_of_params: Any):
        return self.raw.executemany(sql, seq_of_params)

    def executescript(self, script: str) -> None:
        self.raw.executescript(script)

    def commit(self) -> None:
        self.raw.commit()

    def rollback(self) -> None:
        try:
            self.raw.rollback()
        except Exception:
            pass

    @contextmanager
    def transaction(self) -> Iterator["_Connection"]:
        try:
            self.raw.execute("BEGIN IMMEDIATE")
        except sqlite3.Error:
            # A connection already inside a transaction cannot begin another.
            pass
        try:
            yield self
        except Exception:
            self.rollback()
            raise
        else:
            self.commit()

    def release(self) -> None:
        if self.close_on_release:
            try:
                self.raw.close()
            except Exception:
                pass

    def __enter__(self) -> "_Connection":
        return self

    def __exit__(self, exc_type, exc, tb) -> None:
        if exc_type is not None:
            self.rollback()
        self.release()


class _PgConnection(_Connection):
    dialect = "postgres"

    def __init__(self, raw: Any):
        super().__init__(raw, close_on_release=True)

    def execute(self, sql: str, params: Any = None):
        translated = sql.replace("?", "%s") if params is not None else sql
        if params is None:
            return self.raw.execute(translated)
        return self.raw.execute(translated, params)

    def executemany(self, sql: str, seq_of_params: Any):
        cursor = self.raw.cursor()
        cursor.executemany(sql.replace("?", "%s"), seq_of_params)
        return cursor

    def executescript(self, script: str) -> None:
        for statement in _split_sql(script):
            self.raw.execute(statement)

    def commit(self) -> None:
        # The connection is autocommit; this is intentionally a no-op.
        return None

    def rollback(self) -> None:
        try:
            self.raw.rollback()
        except Exception:
            pass

    @contextmanager
    def transaction(self) -> Iterator["_PgConnection"]:
        with self.raw.transaction():
            yield self


# ---------------------------------------------------------------------------
# SQLite connection management
# ---------------------------------------------------------------------------


def _sqlite_connect(path: str) -> _Connection:
    path = os.path.abspath(path)
    connection = getattr(_local, "connection", None)
    current_path = getattr(_local, "path", None)

    if connection is not None and current_path == path:
        try:
            connection.execute("SELECT 1")
            return _Connection(connection)
        except sqlite3.Error:
            try:
                connection.close()
            except sqlite3.Error:
                pass
            _local.connection = None
            _local.path = None

    os.makedirs(os.path.dirname(path), exist_ok=True)
    connection = sqlite3.connect(path, timeout=10.0, check_same_thread=False)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA journal_mode = WAL")
    connection.execute("PRAGMA synchronous = NORMAL")
    connection.execute("PRAGMA foreign_keys = ON")
    _local.connection = connection
    _local.path = path
    _local.schema_ready_for = None

    return _Connection(connection)


def close_sqlite() -> None:
    connection = getattr(_local, "connection", None)
    if connection is not None:
        try:
            connection.close()
        except sqlite3.Error:
            pass
    _local.connection = None
    _local.path = None
    _local.schema_ready_for = None


# ---------------------------------------------------------------------------
# PostgreSQL connection management
# ---------------------------------------------------------------------------


def _dsn_candidates(dsn: str) -> Iterator[str]:
    """Yield the configured DSN, then a Supabase session-pooler variant.

    Supabase's direct ``db.<ref>.supabase.co`` host is IPv6-only on several
    plans. The session pooler is IPv4 and supports psycopg's session features,
    so it is the preferred fallback.
    """

    yield dsn

    try:
        parsed = urlsplit(dsn)
        host = parsed.hostname or ""
    except Exception:
        return

    if not (host.startswith("db.") and host.endswith(".supabase.co")):
        return

    ref = host.split(".")[1]
    username = unquote(parsed.username or "postgres")
    password = unquote(parsed.password or "")

    if not username.startswith("postgres."):
        username = f"postgres.{ref}"

    path = parsed.path or "/postgres"
    query = parsed.query

    for prefix in ("aws-0", "aws-1"):
        netloc = (
            f"{quote(username, safe='')}:{quote(password, safe='')}"
            f"@{prefix}-ap-south-1.pooler.supabase.com:5432"
        )
        yield urlunsplit(
            (parsed.scheme or "postgresql", netloc, path, query, "")
        )


def _role_switching_enabled() -> bool:
    disabled = os.environ.get("CAMPUSMATE_PG_RLS", "").strip().lower()
    return disabled not in {"0", "false", "no", "off"}


def _is_supabase_host(dsn: str) -> bool:
    try:
        host = urlsplit(dsn).hostname or ""
    except Exception:
        return False
    return "supabase.co" in host


def _apply_owner(raw: Any, owner_id: str) -> None:
    if not _role_switching_enabled():
        return

    sub = owner_id.split(":", 1)[1] if owner_id.startswith("google:") else owner_id
    claims = json.dumps({"sub": sub, "role": "authenticated"})

    raw.execute("SET ROLE authenticated")
    raw.execute(
        "SELECT set_config('request.jwt.claims', %s, false)",
        (claims,),
    )


def _connect_postgres(owner_id: str | None) -> _PgConnection:
    global _working_dsn

    try:
        import psycopg
        from psycopg.rows import dict_row
    except ImportError as exc:  # pragma: no cover - exercised only when missing
        raise RuntimeError(
            "PostgreSQL is configured but psycopg is not installed. "
            "Run: pip install 'psycopg[binary]'"
        ) from exc

    dsn = _working_dsn or get_dsn()
    if not dsn:
        raise RuntimeError("PostgreSQL selected but no database URL is configured.")

    candidates = [dsn] if _working_dsn else list(_dsn_candidates(dsn))
    last_error: Exception | None = None

    for candidate in candidates:
        kwargs: dict[str, Any] = {
            "row_factory": dict_row,
            "autocommit": True,
            "connect_timeout": 20,
            "application_name": "CampusMate",
        }
        if _is_supabase_host(candidate) and "sslmode=" not in candidate:
            kwargs["sslmode"] = "require"

        try:
            raw = psycopg.connect(candidate, **kwargs)
            if owner_id:
                try:
                    _apply_owner(raw, owner_id)
                except Exception:
                    raw.close()
                    raise
            _working_dsn = candidate
            return _PgConnection(raw)
        except Exception as exc:  # try the next candidate
            last_error = exc

    raise RuntimeError(
        f"Could not connect to PostgreSQL ({redact_dsn(dsn)}): "
        f"{type(last_error).__name__}: {last_error}"
    ) from last_error


def connect(
    owner_id: str | None = None,
    *,
    sqlite_path: str | None = None,
) -> _Connection:
    """Open an owner-scoped connection.

    ``owner_id=None`` is the deliberate administrative scope used for schema
    setup and legacy reconciliation. Normal store calls must always pass an
    owner.
    """

    if using_postgres():
        return _connect_postgres(owner_id)
    return _sqlite_connect(sqlite_path or default_sqlite_path())


# ---------------------------------------------------------------------------
# Schema initialization
# ---------------------------------------------------------------------------


def _ensure_authenticated_role(raw: Any, dsn: str) -> None:
    row = raw.execute(
        "SELECT 1 AS present FROM pg_roles WHERE rolname = 'authenticated'"
    ).fetchone()
    if row:
        return

    if _is_supabase_host(dsn):
        # Managed Supabase projects always provide this role.
        raise RuntimeError(
            "Supabase role 'authenticated' is missing; run scripts/supabase_rls.sql "
            "in the Supabase SQL editor."
        )

    raw.execute("CREATE ROLE authenticated NOLOGIN")


def initialize_schema(sqlite_path: str | None = None) -> str:
    """Create tables, indexes, grants, and RLS policies. Safe to repeat."""

    if using_postgres():
        dsn = get_dsn()
        key = ("postgres", redact_dsn(dsn))
        path = redact_dsn(dsn)
    else:
        path = os.path.abspath(sqlite_path or default_sqlite_path())
        key = ("sqlite", path)

    if key in _schema_ready:
        try:
            connection = connect(None, sqlite_path=path)
            connection.execute(
                "SELECT 1 FROM conversations LIMIT 1"
            ).fetchall()
            connection.execute("SELECT 1 FROM messages LIMIT 1").fetchall()
            connection.execute("SELECT 1 FROM memories LIMIT 1").fetchall()
            connection.release()
            return path
        except Exception:
            with _schema_lock:
                _schema_ready.discard(key)

    with _schema_lock:
        if using_postgres():
            dsn = get_dsn()
            connection = connect(None)
            try:
                _ensure_authenticated_role(connection.raw, dsn)
                connection.executescript(POSTGRES_SCHEMA)
                connection.executescript(POSTGRES_RLS)
                connection.executescript(POSTGRES_GRANTS)
            finally:
                connection.release()
        else:
            connection = connect(None, sqlite_path=path)
            try:
                connection.executescript(SQLITE_SCHEMA)
                connection.commit()
            finally:
                connection.release()

        _schema_ready.add(key)

    return path


def reset_for_tests() -> None:
    """Forget cached connections and schema state between tests."""

    global _working_dsn

    close_sqlite()
    with _schema_lock:
        _schema_ready.clear()
    _working_dsn = None
