"""Verify the configured PostgreSQL database and its row-level security.

Works against Supabase or a local PostgreSQL. Credentials are never printed.

Usage:
    python scripts/verify_database.py
    python scripts/verify_database.py --write

Without --write it only checks connectivity, schema, and policy presence.
With --write it creates two temporary Google subjects, proves SELECT / INSERT /
UPDATE / DELETE isolation in both directions, then removes its own rows.
"""

from __future__ import annotations

import argparse
import sys
import uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import db_backend  # noqa: E402

SUB_A = "google:verify-a-" + uuid.uuid4().hex[:8]
SUB_B = "google:verify-b-" + uuid.uuid4().hex[:8]


def _check(result: bool, label: str, failures: list[str]) -> None:
    print(("PASS  " if result else "FAIL  ") + label)
    if not result:
        failures.append(label)


def _rowcount(cursor) -> int:
    return int(cursor.rowcount or 0)


def verify(write: bool) -> int:
    if not db_backend.using_postgres():
        print("ERROR: no PostgreSQL URL configured.")
        return 2

    print("PostgreSQL:", db_backend.redact_dsn(db_backend.get_dsn()))
    print("Backend   :", db_backend.backend_name())

    failures: list[str] = []
    conversation_a = "verify-conv-a-" + uuid.uuid4().hex
    conversation_b = "verify-conv-b-" + uuid.uuid4().hex
    memory_a = "verify-mem-a-" + uuid.uuid4().hex
    memory_b = "verify-mem-b-" + uuid.uuid4().hex
    now = 1_800_000_000_000

    db_backend.initialize_schema()

    with db_backend.connect(None) as admin:
        tables = admin.execute(
            "SELECT relname, relrowsecurity FROM pg_class "
            "WHERE relname IN ('conversations', 'messages', 'memories') "
            "ORDER BY relname"
        ).fetchall()
        enabled = {row["relname"]: bool(row["relrowsecurity"]) for row in tables}
        for table in ("conversations", "messages", "memories"):
            _check(enabled.get(table, False), f"RLS enabled: {table}", failures)

        policies = {
            row["polname"]
            for row in admin.execute(
                "SELECT polname FROM pg_policy"
            ).fetchall()
        }
        for policy in (
            "conversations_owner_isolation",
            "messages_owner_isolation",
            "memories_owner_isolation",
        ):
            _check(policy in policies, f"policy exists: {policy}", failures)

    if not write:
        if failures:
            print("\nRESULT: FAIL")
            return 1
        print("\nRESULT: PASS (connectivity/schema only; rerun with --write for RLS)")
        return 0

    try:
        # Seed one row per subject with administrative scope.
        with db_backend.connect(None) as admin:
            admin.execute(
                "INSERT INTO conversations (id, owner_id, title, preview, "
                "first_message, created_at, updated_at) "
                "VALUES (?, ?, 'Verify A', '', '', ?, ?)",
                (conversation_a, SUB_A, now, now),
            )
            admin.execute(
                "INSERT INTO conversations (id, owner_id, title, preview, "
                "first_message, created_at, updated_at) "
                "VALUES (?, ?, 'Verify B', '', '', ?, ?)",
                (conversation_b, SUB_B, now, now),
            )
            admin.execute(
                "INSERT INTO messages (conversation_id, idx, id, role, content, "
                "ts, kind, attachments) VALUES (?, 0, ?, 'user', 'secret A', ?, "
                "'chat', '[]')",
                (conversation_a, "msg-a-" + uuid.uuid4().hex, now),
            )
            admin.execute(
                "INSERT INTO messages (conversation_id, idx, id, role, content, "
                "ts, kind, attachments) VALUES (?, 0, ?, 'user', 'secret B', ?, "
                "'chat', '[]')",
                (conversation_b, "msg-b-" + uuid.uuid4().hex, now),
            )
            admin.execute(
                "INSERT INTO memories (id, owner_id, category, content, source, "
                "created_at, updated_at) VALUES (?, ?, 'important', 'mem A', "
                "'verify', ?, ?)",
                (memory_a, SUB_A, now, now),
            )
            admin.execute(
                "INSERT INTO memories (id, owner_id, category, content, source, "
                "created_at, updated_at) VALUES (?, ?, 'important', 'mem B', "
                "'verify', ?, ?)",
                (memory_b, SUB_B, now, now),
            )
            admin.commit()

        # SELECT isolation: no WHERE clause at all. RLS must do the filtering.
        with db_backend.connect(SUB_A) as scoped_a:
            visible = {
                row["id"]
                for row in scoped_a.execute(
                    "SELECT id FROM conversations"
                ).fetchall()
            }
            _check(conversation_a in visible, "A can select own conversation", failures)
            _check(
                conversation_b not in visible,
                "A cannot select B conversation",
                failures,
            )

        with db_backend.connect(SUB_B) as scoped_b:
            visible = {
                row["id"]
                for row in scoped_b.execute(
                    "SELECT id FROM conversations"
                ).fetchall()
            }
            _check(conversation_b in visible, "B can select own conversation", failures)
            _check(
                conversation_a not in visible,
                "B cannot select A conversation",
                failures,
            )

        # UPDATE isolation.
        with db_backend.connect(SUB_B) as scoped_b:
            result = scoped_b.execute(
                "UPDATE conversations SET title = 'stolen' WHERE id = ?",
                (conversation_a,),
            )
            _check(_rowcount(result) == 0, "B cannot update A conversation", failures)
            result = scoped_b.execute(
                "UPDATE memories SET content = 'stolen' WHERE id = ?",
                (memory_a,),
            )
            _check(_rowcount(result) == 0, "B cannot update A memory", failures)

        # DELETE isolation.
        with db_backend.connect(SUB_B) as scoped_b:
            result = scoped_b.execute(
                "DELETE FROM conversations WHERE id = ?", (conversation_a,)
            )
            _check(_rowcount(result) == 0, "B cannot delete A conversation", failures)
            result = scoped_b.execute(
                "DELETE FROM memories WHERE id = ?", (memory_a,)
            )
            _check(_rowcount(result) == 0, "B cannot delete A memory", failures)

        # INSERT isolation: write a row owned by A while scoped to B.
        blocked = False
        try:
            with db_backend.connect(SUB_B) as scoped_b:
                scoped_b.execute(
                    "INSERT INTO conversations (id, owner_id, title, preview, "
                    "first_message, created_at, updated_at) "
                    "VALUES (?, ?, 'forged', '', '', ?, ?)",
                    ("forged-" + uuid.uuid4().hex, SUB_A, now, now),
                )
                scoped_b.commit()
        except Exception:
            blocked = True
        _check(blocked, "B cannot insert a conversation owned by A", failures)

        blocked = False
        try:
            with db_backend.connect(SUB_B) as scoped_b:
                scoped_b.execute(
                    "INSERT INTO messages (conversation_id, idx, id, role, "
                    "content, ts, kind, attachments) "
                    "VALUES (?, 1, ?, 'user', 'forged', ?, 'chat', '[]')",
                    (conversation_a, "msg-forged-" + uuid.uuid4().hex, now),
                )
                scoped_b.commit()
        except Exception:
            blocked = True
        _check(blocked, "B cannot insert a message into A conversation", failures)

        blocked = False
        try:
            with db_backend.connect(SUB_B) as scoped_b:
                scoped_b.execute(
                    "INSERT INTO memories (id, owner_id, category, content, "
                    "source, created_at, updated_at) "
                    "VALUES (?, ?, 'important', 'forged', 'verify', ?, ?)",
                    ("mem-forged-" + uuid.uuid4().hex, SUB_A, now, now),
                )
                scoped_b.commit()
        except Exception:
            blocked = True
        _check(blocked, "B cannot insert a memory owned by A", failures)

        # Positive control: B can read and write its own rows.
        with db_backend.connect(SUB_B) as scoped_b:
            own = scoped_b.execute(
                "SELECT content FROM messages WHERE conversation_id = ?",
                (conversation_b,),
            ).fetchall()
            _check(
                [row["content"] for row in own] == ["secret B"],
                "B can read own messages",
                failures,
            )
            result = scoped_b.execute(
                "UPDATE memories SET content = 'mem B updated' WHERE id = ?",
                (memory_b,),
            )
            _check(_rowcount(result) == 1, "B can update own memory", failures)
            scoped_b.commit()

    finally:
        with db_backend.connect(None) as admin:
            admin.execute(
                "DELETE FROM conversations WHERE id IN (?, ?)",
                (conversation_a, conversation_b),
            )
            admin.execute(
                "DELETE FROM memories WHERE id IN (?, ?)",
                (memory_a, memory_b),
            )
            admin.execute(
                "DELETE FROM conversations WHERE id LIKE 'forged-%'"
            )
            admin.commit()

    if failures:
        print("\nRESULT: FAIL")
        for failure in failures:
            print("  -", failure)
        return 1

    print("\nRESULT: PASS (SELECT / INSERT / UPDATE / DELETE isolation)")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--write",
        action="store_true",
        help="Create temporary rows and exercise write isolation.",
    )
    args = parser.parse_args()
    return verify(args.write)


if __name__ == "__main__":
    raise SystemExit(main())
