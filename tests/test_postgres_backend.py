"""PostgreSQL / Supabase backend tests using a real local PostgreSQL 16 server.

These are skipped when ``pgserver`` is unavailable. They exercise the same
schema, the same RLS policies, and the same store code that runs against
Supabase; only the host differs. The actual Supabase project is verified
separately by ``scripts/verify_database.py`` once ``SUPABASE_DB_URL`` is set.
"""

from __future__ import annotations

import json
import os
import sqlite3
import tempfile
import uuid

import pytest

import db_backend
import conversation_store
import memory_store
from scripts import migrate_sqlite_to_postgres as migration


pgserver = pytest.importorskip("pgserver")


@pytest.fixture(scope="session")
def postgres_uri():
    data_dir = tempfile.mkdtemp(prefix="campusmate_pgtest_")
    server = pgserver.get_server(data_dir)
    try:
        yield server.get_uri()
    finally:
        try:
            server.cleanup()
        except Exception:
            pass


@pytest.fixture()
def postgres_backend(monkeypatch, postgres_uri):
    monkeypatch.setenv("SUPABASE_DB_URL", postgres_uri)
    monkeypatch.setenv("CAMPUSMATE_PG_RLS", "1")
    monkeypatch.delenv("CAMPUSMATE_FORCE_SQLITE", raising=False)
    monkeypatch.delenv("DATABASE_URL", raising=False)
    monkeypatch.delenv("CAMPUSMATE_PG_URL", raising=False)

    db_backend.reset_for_tests()
    yield postgres_uri
    db_backend.reset_for_tests()


def owner(tag: str) -> str:
    return f"google:{tag}-{uuid.uuid4().hex[:10]}"


def message(role: str, content: str, **extra):
    base = {
        "id": uuid.uuid4().hex,
        "role": role,
        "content": content,
        "ts": 1_800_000_000_000 + len(content),
        "kind": "chat",
        "attachments": [],
    }
    base.update(extra)
    return base


# ---------------------------------------------------------------------------
# Connection, schema, persistence
# ---------------------------------------------------------------------------


def test_connection_and_schema_are_real_postgres(postgres_backend):
    db_backend.initialize_schema()

    with db_backend.connect(None) as admin:
        version = admin.execute("SHOW server_version").fetchone()
        assert version
        tables = {
            row["relname"]
            for row in admin.execute(
                "SELECT relname FROM pg_class WHERE relkind = 'r'"
            ).fetchall()
        }
        assert {"conversations", "messages", "memories"} <= tables

        enabled = {
            row["relname"]: row["relrowsecurity"]
            for row in admin.execute(
                "SELECT relname, relrowsecurity FROM pg_class "
                "WHERE relname IN ('conversations', 'messages', 'memories')"
            ).fetchall()
        }
        assert enabled == {
            "conversations": True,
            "messages": True,
            "memories": True,
        }


def test_conversation_and_memory_persist_across_calls(postgres_backend):
    conversation_store.initialize()
    alice = owner("alice")
    cid = conversation_store.create_conversation(alice, title="Persisted")

    conversation_store.save_messages(
        alice,
        cid,
        [
            message("user", "hello", attachments=[
                {"name": "notes.pdf", "type": "application/pdf", "size": 42}
            ]),
            message("assistant", "hi"),
        ],
    )

    memory_id = memory_store.add_memory(alice, "Alice likes Python", "technical")
    assert memory_id

    loaded = conversation_store.get_messages(alice, cid)
    assert [row["content"] for row in loaded] == ["hello", "hi"]
    assert loaded[0]["attachments"] == [
        {"name": "notes.pdf", "type": "application/pdf", "size": 42}
    ]
    assert memory_store.get_memory(alice, memory_id)["content"] == (
        "Alice likes Python"
    )

    # A new connection (not the same session) still sees the data.
    db_backend.reset_for_tests()
    assert conversation_store.get_conversation(alice, cid)["title"] == "Persisted"


# ---------------------------------------------------------------------------
# RLS: two Google subjects
# ---------------------------------------------------------------------------


def test_rls_select_isolation_without_where_clause(postgres_backend):
    db_backend.initialize_schema()

    alice = owner("alice")
    bob = owner("bob")
    alice_cid = conversation_store.create_conversation(alice, title="A")
    bob_cid = conversation_store.create_conversation(bob, title="B")
    conversation_store.save_messages(
        alice, alice_cid, [message("user", "alice secret")]
    )
    conversation_store.save_messages(
        bob, bob_cid, [message("user", "bob secret")]
    )

    with db_backend.connect(alice) as scoped:
        rows = scoped.execute("SELECT id FROM conversations").fetchall()
        assert alice_cid in {row["id"] for row in rows}
        assert bob_cid not in {row["id"] for row in rows}

        messages = scoped.execute(
            "SELECT content FROM messages WHERE conversation_id = ?",
            (bob_cid,),
        ).fetchall()
        assert messages == []


def test_rls_blocks_cross_owner_insert_update_delete(postgres_backend):
    db_backend.initialize_schema()

    alice = owner("alice")
    bob = owner("bob")
    alice_cid = conversation_store.create_conversation(alice, title="A")
    alice_memory = memory_store.add_memory(alice, "alice memory", "important")
    now = 1_800_000_000_000

    with db_backend.connect(bob) as scoped:
        assert scoped.execute(
            "UPDATE conversations SET title = 'stolen' WHERE id = ?",
            (alice_cid,),
        ).rowcount == 0
        assert scoped.execute(
            "DELETE FROM conversations WHERE id = ?", (alice_cid,)
        ).rowcount == 0
        assert scoped.execute(
            "UPDATE memories SET content = 'stolen' WHERE id = ?",
            (alice_memory,),
        ).rowcount == 0
        assert scoped.execute(
            "DELETE FROM memories WHERE id = ?", (alice_memory,)
        ).rowcount == 0

        with pytest.raises(Exception):
            scoped.execute(
                "INSERT INTO conversations (id, owner_id, title, preview, "
                "first_message, created_at, updated_at) "
                "VALUES (?, ?, 'forged', '', '', ?, ?)",
                ("forged-" + uuid.uuid4().hex, alice, now, now),
            )

        with pytest.raises(Exception):
            scoped.execute(
                "INSERT INTO messages (conversation_id, idx, id, role, "
                "content, ts, kind, attachments) "
                "VALUES (?, 5, ?, 'user', 'forged', ?, 'chat', '[]')",
                (alice_cid, uuid.uuid4().hex, now),
            )

        with pytest.raises(Exception):
            scoped.execute(
                "INSERT INTO memories (id, owner_id, category, content, "
                "source, created_at, updated_at) "
                "VALUES (?, ?, 'important', 'forged', 'test', ?, ?)",
                (uuid.uuid4().hex, alice, now, now),
            )

    # Alice's rows are unchanged.
    assert conversation_store.get_conversation(alice, alice_cid)["title"] == "A"
    assert memory_store.get_memory(alice, alice_memory)["content"] == "alice memory"


def test_store_cannot_read_or_write_another_owner(postgres_backend):
    alice = owner("alice")
    bob = owner("bob")
    cid = conversation_store.create_conversation(alice, title="A")
    conversation_store.save_messages(alice, cid, [message("user", "secret")])

    assert conversation_store.get_conversation(bob, cid) is None
    assert conversation_store.get_messages(bob, cid) == []
    assert conversation_store.list_conversations(bob) == []
    assert conversation_store.save_messages(bob, cid, [message("user", "x")]) == 0
    assert conversation_store.delete_conversation(bob, cid) is False
    assert conversation_store.update_conversation(bob, cid, title="x") is False
    assert conversation_store.conversation_count(alice) == 1


# ---------------------------------------------------------------------------
# Chat management
# ---------------------------------------------------------------------------


def test_delete_all_conversations_keeps_memories(postgres_backend):
    alice = owner("alice")
    bob = owner("bob")

    first = conversation_store.create_conversation(alice, title="one")
    second = conversation_store.create_conversation(alice, title="two")
    for cid in (first, second):
        conversation_store.save_messages(alice, cid, [message("user", cid)])

    bob_cid = conversation_store.create_conversation(bob, title="bob")
    conversation_store.save_messages(bob, bob_cid, [message("user", "bob")])

    alice_memory = memory_store.add_memory(alice, "keep me", "important")

    removed = conversation_store.delete_all_conversations(alice)

    assert removed == 2
    assert conversation_store.list_conversations(alice) == []
    assert memory_store.get_memory(alice, alice_memory) is not None
    assert conversation_store.get_messages(alice, first) == []
    assert conversation_store.get_conversation(bob, bob_cid) is not None


def test_prune_is_explicit_and_does_not_run_on_read(postgres_backend):
    alice = owner("alice")
    ids = [
        conversation_store.create_conversation(alice, title=f"c{index}")
        for index in range(5)
    ]

    # Reading the sidebar must never delete anything.
    conversation_store.list_conversations(alice)
    assert conversation_store.conversation_count(alice) == 5

    assert conversation_store.prune_conversations(alice, keep=2) == 3
    remaining = conversation_store.conversation_count(alice)
    assert remaining == 2
    assert ids  # ids are preserved for the caller's diagnostics


# ---------------------------------------------------------------------------
# Legacy reconciliation under RLS
# ---------------------------------------------------------------------------


def test_reconcile_claims_exact_email_and_quarantines_shared(postgres_backend):
    db_backend.initialize_schema()

    target = owner("alice")
    legacy_email_owner = "google:alice@example.com"
    other = "google:other@example.com"
    shared = "shared-installation-owner"
    now = 1_800_000_000_000

    with db_backend.connect(None) as admin:
        for cid, owner_id in (
            ("legacy-alice", legacy_email_owner),
            ("legacy-other", other),
            ("legacy-shared", shared),
        ):
            admin.execute(
                "INSERT INTO conversations (id, owner_id, title, preview, "
                "first_message, created_at, updated_at) "
                "VALUES (?, ?, 'legacy', '', '', ?, ?)",
                (cid, owner_id, now, now),
            )
        admin.execute(
            "INSERT INTO memories (id, owner_id, category, content, source, "
            "created_at, updated_at) VALUES ('legacy-memory', ?, 'important', "
            "'legacy memory', 'test', ?, ?)",
            (shared, now, now),
        )
        admin.commit()

    result = conversation_store.reconcile_legacy(target, "alice@example.com")
    assert result["claimed"] == 1
    assert result["quarantined"] == 1

    memory_result = memory_store.reconcile_legacy(target, "alice@example.com")
    assert memory_result["quarantined"] == 1

    assert conversation_store.get_conversation(target, "legacy-alice") is not None
    assert conversation_store.get_conversation(target, "legacy-shared") is None
    assert conversation_store.get_conversation(other, "legacy-other") is not None
    assert conversation_store.get_conversation(target, "legacy-other") is None

    # Idempotent: a second pass claims/quarantines nothing.
    assert conversation_store.reconcile_legacy(target, "alice@example.com") == {
        "claimed": 0,
        "quarantined": 0,
    }


# ---------------------------------------------------------------------------
# Migration
# ---------------------------------------------------------------------------


def _make_sqlite_source(path: str) -> dict:
    connection = sqlite3.connect(path)
    connection.executescript(db_backend.SQLITE_SCHEMA)

    conversation_id = "migrate-conv-" + uuid.uuid4().hex
    memory_id = "migrate-mem-" + uuid.uuid4().hex
    legacy_owner = "google:migrate@example.com"

    connection.execute(
        "INSERT INTO conversations (id, owner_id, title, preview, "
        "first_message, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        (
            conversation_id,
            legacy_owner,
            "Migrated title",
            "preview",
            "first question",
            1_700_000_000_000,
            1_700_000_100_000,
        ),
    )
    attachments = json.dumps(
        [{"name": "a.pdf", "type": "application/pdf", "size": 123}]
    )
    connection.execute(
        "INSERT INTO messages (conversation_id, idx, id, role, content, ts, "
        "kind, attachments) VALUES (?, 0, 'migrate-msg-1', 'user', "
        "'first question', ?, 'chat', ?)",
        (conversation_id, 1_700_000_000_000, attachments),
    )
    connection.execute(
        "INSERT INTO messages (conversation_id, idx, id, role, content, ts, "
        "kind, attachments) VALUES (?, 1, 'migrate-msg-2', 'assistant', "
        "'answer', ?, 'quiz_internal', '[]')",
        (conversation_id, 1_700_000_000_100),
    )
    connection.execute(
        "INSERT INTO memories (id, owner_id, category, content, source, "
        "created_at, updated_at) VALUES (?, ?, 'goals', 'migrated memory', "
        "'user', ?, ?)",
        (memory_id, legacy_owner, 1_700_000_000_000, 1_700_000_000_000),
    )
    connection.commit()
    connection.close()

    return {
        "conversation_id": conversation_id,
        "memory_id": memory_id,
        "legacy_owner": legacy_owner,
        "attachments": attachments,
    }


def test_migration_is_idempotent_and_preserves_rows(postgres_backend):
    source_dir = tempfile.mkdtemp(prefix="campusmate_migrate_")
    source_path = os.path.join(source_dir, "history.db")
    seeded = _make_sqlite_source(source_path)

    assert migration.migrate(source_path, dry_run=False, verify_only=False) == 0
    # Second run must not duplicate or fail.
    assert migration.migrate(source_path, dry_run=False, verify_only=False) == 0

    with db_backend.connect(None) as admin:
        conversation = admin.execute(
            "SELECT * FROM conversations WHERE id = ?",
            (seeded["conversation_id"],),
        ).fetchone()
        assert conversation["owner_id"] == seeded["legacy_owner"]
        assert conversation["created_at"] == 1_700_000_000_000
        assert conversation["updated_at"] == 1_700_000_100_000

        messages = admin.execute(
            "SELECT * FROM messages WHERE conversation_id = ? ORDER BY idx",
            (seeded["conversation_id"],),
        ).fetchall()
        assert len(messages) == 2
        assert messages[0]["attachments"] == seeded["attachments"]
        assert messages[1]["kind"] == "quiz_internal"

        memory = admin.execute(
            "SELECT * FROM memories WHERE id = ?", (seeded["memory_id"],)
        ).fetchone()
        assert memory["content"] == "migrated memory"

        admin.execute(
            "DELETE FROM conversations WHERE id = ?",
            (seeded["conversation_id"],),
        )
        admin.execute(
            "DELETE FROM memories WHERE id = ?", (seeded["memory_id"],)
        )
        admin.commit()
