"""Copy CampusMate SQLite history into PostgreSQL (Supabase).

Preservation rules:
  * IDs, timestamps, owners, kinds, and attachment metadata are copied verbatim.
  * Nothing is deleted from SQLite or from PostgreSQL.
  * Re-running is safe: existing rows are left untouched (ON CONFLICT DO
    NOTHING), so the migration is idempotent.
  * Row counts are verified after the copy and mismatches are reported.

Usage:
    python scripts/migrate_sqlite_to_postgres.py
    python scripts/migrate_sqlite_to_postgres.py --sqlite <path> --dry-run
    python scripts/migrate_sqlite_to_postgres.py --verify-only

The PostgreSQL URL is read from SUPABASE_DB_URL / DATABASE_URL /
CAMPUSMATE_PG_URL, or Streamlit secrets. Credentials are never printed.
"""

from __future__ import annotations

import argparse
import os
import sqlite3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import db_backend  # noqa: E402


TABLES = ("conversations", "messages", "memories")


def _sqlite_rows(connection, table, order_by):
    cursor = connection.execute(f"SELECT * FROM {table} ORDER BY {order_by}")
    columns = [column[0] for column in cursor.description]
    return [dict(zip(columns, row)) for row in cursor.fetchall()]


def _count(connection, table):
    row = connection.execute(f"SELECT COUNT(*) AS n FROM {table}").fetchone()
    return int(row["n"])


def _ids(connection, table, key):
    rows = connection.execute(f"SELECT {key} AS k FROM {table}").fetchall()
    return {row["k"] for row in rows}


def migrate(sqlite_path: str, dry_run: bool, verify_only: bool) -> int:
    if not os.path.exists(sqlite_path):
        print(f"ERROR: SQLite database not found: {sqlite_path}")
        return 2

    if not db_backend.using_postgres():
        print(
            "ERROR: no PostgreSQL URL configured. Set SUPABASE_DB_URL "
            "(or DATABASE_URL / CAMPUSMATE_PG_URL)."
        )
        return 2

    print("PostgreSQL:", db_backend.redact_dsn(db_backend.get_dsn()))
    print("SQLite    :", sqlite_path)

    source = sqlite3.connect(f"file:{sqlite_path}?mode=ro", uri=True)
    source.row_factory = sqlite3.Row

    try:
        conversation_rows = _sqlite_rows(
            source, "conversations", "created_at, id"
        )
        message_rows = _sqlite_rows(
            source, "messages", "conversation_id, idx"
        )
        memory_rows = _sqlite_rows(source, "memories", "created_at, id")

        print(
            "Source counts:",
            f"conversations={len(conversation_rows)}",
            f"messages={len(message_rows)}",
            f"memories={len(memory_rows)}",
        )

        if dry_run:
            print("Dry run: no rows written.")
            return 0

        db_backend.initialize_schema()

        if not verify_only:
            inserted = {"conversations": 0, "messages": 0, "memories": 0}

            with db_backend.connect(None) as target:
                for row in conversation_rows:
                    result = target.execute(
                        """
                        INSERT INTO conversations
                            (id, owner_id, title, preview, first_message,
                             created_at, updated_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?)
                        ON CONFLICT (id) DO NOTHING
                        """,
                        (
                            row["id"],
                            row["owner_id"],
                            row["title"],
                            row["preview"],
                            row["first_message"],
                            row["created_at"],
                            row["updated_at"],
                        ),
                    )
                    inserted["conversations"] += result.rowcount or 0

                for row in message_rows:
                    result = target.execute(
                        """
                        INSERT INTO messages
                            (conversation_id, idx, id, role, content, ts,
                             kind, attachments)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                        ON CONFLICT (conversation_id, idx) DO NOTHING
                        """,
                        (
                            row["conversation_id"],
                            row["idx"],
                            row["id"],
                            row["role"],
                            row["content"],
                            row["ts"],
                            row["kind"],
                            row["attachments"] or "[]",
                        ),
                    )
                    inserted["messages"] += result.rowcount or 0

                for row in memory_rows:
                    result = target.execute(
                        """
                        INSERT INTO memories
                            (id, owner_id, category, content, source,
                             created_at, updated_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?)
                        ON CONFLICT (id) DO NOTHING
                        """,
                        (
                            row["id"],
                            row["owner_id"],
                            row["category"],
                            row["content"],
                            row["source"],
                            row["created_at"],
                            row["updated_at"],
                        ),
                    )
                    inserted["memories"] += result.rowcount or 0

                target.commit()

            print("Inserted this run:", inserted)

        # ---- verification -------------------------------------------------
        failures: list[str] = []

        with db_backend.connect(None) as target:
            target_counts = {table: _count(target, table) for table in TABLES}
            print("Target counts:", target_counts)

            missing_conversations = _ids(
                source, "conversations", "id"
            ) - _ids(target, "conversations", "id")
            if missing_conversations:
                failures.append(
                    f"{len(missing_conversations)} conversations missing"
                )

            source_message_keys = _ids(
                source, "messages", "conversation_id || ':' || idx"
            )
            target_message_keys = _ids(
                target, "messages", "conversation_id || ':' || idx"
            )
            missing_messages = source_message_keys - target_message_keys
            if missing_messages:
                failures.append(f"{len(missing_messages)} messages missing")

            missing_memories = _ids(source, "memories", "id") - _ids(
                target, "memories", "id"
            )
            if missing_memories:
                failures.append(f"{len(missing_memories)} memories missing")

            # Content spot-check: every source memory body must match.
            target_memories = {
                row["id"]: row["content"]
                for row in target.execute(
                    "SELECT id, content FROM memories"
                ).fetchall()
            }
            for row in memory_rows:
                if target_memories.get(row["id"]) != row["content"]:
                    failures.append(f"memory content mismatch: {row['id']}")
                    break

            target_conversations = {
                row["id"]: (row["owner_id"], row["created_at"])
                for row in target.execute(
                    "SELECT id, owner_id, created_at FROM conversations"
                ).fetchall()
            }
            for row in conversation_rows:
                existing = target_conversations.get(row["id"])
                if existing and existing != (
                    row["owner_id"],
                    row["created_at"],
                ):
                    failures.append(f"conversation mismatch: {row['id']}")
                    break

        if failures:
            print("VERIFICATION FAILED:")
            for failure in failures:
                print("  -", failure)
            return 1

        print(
            "VERIFICATION PASSED: every source id exists in PostgreSQL and "
            "memory bodies match."
        )
        return 0

    finally:
        source.close()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--sqlite",
        default=db_backend.default_sqlite_path(),
        help="Path to the CampusMate SQLite database.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Print source counts without writing.",
    )
    parser.add_argument(
        "--verify-only",
        action="store_true",
        help="Verify an existing migration without inserting.",
    )
    args = parser.parse_args()

    return migrate(args.sqlite, args.dry_run, args.verify_only)


if __name__ == "__main__":
    raise SystemExit(main())
