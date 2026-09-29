"""Unit tests for the V3 conversation store.

Run:  python -m unittest discover -s tests -v

These run against a temporary database via ``CAMPUSMATE_HISTORY_DB`` and never
touch a real history file.
"""

import os
import sqlite3
import sys
import tempfile
import unittest
import uuid

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


class StoreTestCase(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp(prefix="campusmate_v3_")
        os.environ["CAMPUSMATE_HISTORY_DB"] = os.path.join(
            self.tmp, "history.db"
        )

        import conversation_store

        # Fresh module state per test so the thread-local connection is rebound
        # to the new temporary path.
        import importlib

        self.store = importlib.reload(conversation_store)
        self.store.initialize()
        self.owner = "owner-" + uuid.uuid4().hex[:8]
        self.other = "owner-" + uuid.uuid4().hex[:8]

    def tearDown(self):
        try:
            self.store.close()
        except Exception:
            pass

    def msg(self, role, content, **kw):
        base = {
            "id": uuid.uuid4().hex,
            "role": role,
            "content": content,
            "ts": 1700000000000,
            "kind": "chat",
        }
        base.update(kw)
        return base

    # -- schema ------------------------------------------------------------

    def test_01_initialize_is_idempotent_and_outside_repo(self):
        path = self.store.get_db_path()
        self.assertTrue(os.path.exists(path))
        self.assertNotIn("campusmate-redesign", path)
        self.store.initialize()
        self.store.initialize()
        conn = sqlite3.connect(path)
        tables = {
            r[0]
            for r in conn.execute(
                "SELECT name FROM sqlite_master WHERE type='table'"
            )
        }
        self.assertIn("conversations", tables)
        self.assertIn("messages", tables)
        conn.close()

    def test_02_foreign_key_cascade_enabled(self):
        conn = self.store._connect()
        self.assertEqual(
            conn.execute("PRAGMA foreign_keys").fetchone()[0], 1
        )

    # -- CRUD --------------------------------------------------------------

    def test_03_create_and_read_back(self):
        cid = self.store.create_conversation(self.owner)
        found = self.store.get_conversation(self.owner, cid)
        self.assertIsNotNone(found)
        self.assertEqual(found["id"], cid)
        self.assertEqual(found["messageCount"], 0)
        self.assertEqual(self.store.conversation_count(self.owner), 1)

    def test_04_save_and_order_messages(self):
        cid = self.store.create_conversation(self.owner)
        msgs = [
            self.msg("user", "first"),
            self.msg("assistant", "second"),
            self.msg("user", "third"),
            self.msg("assistant", "fourth"),
        ]
        self.assertEqual(self.store.save_messages(self.owner, cid, msgs), 4)
        loaded = self.store.get_messages(self.owner, cid)
        self.assertEqual([m["content"] for m in loaded],
                         ["first", "second", "third", "fourth"])
        self.assertEqual(self.store.get_conversation(self.owner, cid)
                         ["messageCount"], 4)

    def test_05_save_replaces_wholesale_no_duplicates(self):
        cid = self.store.create_conversation(self.owner)
        self.store.save_messages(self.owner, cid,
                                 [self.msg("user", "a"),
                                  self.msg("assistant", "b")])
        self.store.save_messages(self.owner, cid, [self.msg("user", "only")])
        loaded = self.store.get_messages(self.owner, cid)
        self.assertEqual(len(loaded), 1)
        self.assertEqual(loaded[0]["content"], "only")

    def test_06_list_newest_first(self):
        a = self.store.create_conversation(self.owner, title="A")
        b = self.store.create_conversation(self.owner, title="B")
        c = self.store.create_conversation(self.owner, title="C")
        conn = self.store._connect()
        conn.execute("UPDATE conversations SET updated_at=1000 WHERE id=?", (a,))
        conn.execute("UPDATE conversations SET updated_at=3000 WHERE id=?", (c,))
        conn.execute("UPDATE conversations SET updated_at=2000 WHERE id=?", (b,))
        conn.commit()
        order = [row["id"] for row in self.store.list_conversations(self.owner)]
        self.assertEqual(order, [c, b, a])

    def test_07_update_metadata_and_touch(self):
        cid = self.store.create_conversation(self.owner)
        ok = self.store.update_conversation(
            self.owner, cid, title="Machine Learning basics",
            preview="Explain Machine Learning in simple terms",
            first_message="Explain Machine Learning in simple terms",
        )
        self.assertTrue(ok)
        row = self.store.get_conversation(self.owner, cid)
        self.assertEqual(row["title"], "Machine Learning basics")
        self.assertEqual(row["preview"], "Explain Machine Learning in simple terms")

    # -- deletion ----------------------------------------------------------

    def test_08_delete_conversation_cascades_messages(self):
        cid = self.store.create_conversation(self.owner)
        self.store.save_messages(self.owner, cid,
                                 [self.msg("user", "x"),
                                  self.msg("assistant", "y")])
        conn = self.store._connect()
        self.assertEqual(
            conn.execute("SELECT COUNT(*) FROM messages").fetchone()[0], 2
        )
        self.assertTrue(self.store.delete_conversation(self.owner, cid))
        self.assertEqual(
            conn.execute("SELECT COUNT(*) FROM messages").fetchone()[0], 0
        )
        self.assertEqual(self.store.conversation_count(self.owner), 0)

    def test_09_delete_only_targets_one_conversation(self):
        a = self.store.create_conversation(self.owner)
        b = self.store.create_conversation(self.owner)
        self.store.delete_conversation(self.owner, a)
        self.assertIsNone(self.store.get_conversation(self.owner, a))
        self.assertIsNotNone(self.store.get_conversation(self.owner, b))

    # -- owner scoping -----------------------------------------------------

    def test_10_owner_scoping_is_enforced(self):
        cid = self.store.create_conversation(self.owner)
        self.store.save_messages(self.owner, cid, [self.msg("user", "secret")])
        self.assertIsNone(self.store.get_conversation(self.other, cid))
        self.assertEqual(self.store.get_messages(self.other, cid), [])
        self.assertEqual(self.store.list_conversations(self.other), [])
        self.assertEqual(self.store.save_messages(self.other, cid,
                                                  [self.msg("user", "hack")]), 0)
        self.assertFalse(self.store.delete_conversation(self.other, cid))
        self.assertFalse(self.store.update_conversation(self.other, cid,
                                                        title="stolen"))
        self.assertEqual(
            self.store.get_conversation(self.owner, cid)["title"], "New chat"
        )

    # -- malformed data ----------------------------------------------------

    def test_11_malformed_messages_are_dropped(self):
        cid = self.store.create_conversation(self.owner)
        good = self.msg("user", "keep me")
        self.store.save_messages(
            self.owner, cid,
            [good,
             {"role": "system", "content": "bad role"},
             {"role": "user", "content": None},
             {"role": "user", "content": "   "},
             {"role": "user"},
             "not a dict",
             42],
        )
        loaded = self.store.get_messages(self.owner, cid)
        self.assertEqual(len(loaded), 1)
        self.assertEqual(loaded[0]["content"], "keep me")
        # Survives the round trip with the exact keys backend.py needs.
        self.assertIn("role", loaded[0])
        self.assertIn("content", loaded[0])

    def test_12_malformed_rows_directly_in_db_are_filtered_on_read(self):
        cid = self.store.create_conversation(self.owner)
        self.store.save_messages(self.owner, cid, [self.msg("user", "ok")])
        conn = self.store._connect()
        # Simulate a corrupted / foreign-schema row.
        conn.execute(
            "INSERT INTO messages (conversation_id, idx, id, role, content, ts, kind)"
            " VALUES (?, 99, 'x1', 'wizard', 'bad role in db', 1, 'chat')",
            (cid,),
        )
        conn.execute(
            "INSERT INTO messages (conversation_id, idx, id, role, content, ts, kind)"
            " VALUES (?, 100, 'x2', 'assistant', '', 1, 'chat')",
            (cid,),
        )
        conn.execute(
            "INSERT INTO messages (conversation_id, idx, id, role, content, ts, kind)"
            " VALUES (?, 101, 'x3', 'assistant', 'valid', 1, 'nonsense-kind')",
            (cid,),
        )
        conn.commit()
        loaded = self.store.get_messages(self.owner, cid)
        self.assertEqual([m["content"] for m in loaded], ["ok", "valid"])
        self.assertEqual(loaded[1]["kind"], "chat")

    def test_13_non_dict_input_is_survivable(self):
        cid = self.store.create_conversation(self.owner)
        self.assertEqual(self.store.save_messages(self.owner, cid, None), 0)
        self.assertEqual(self.store.save_messages(self.owner, cid, "junk"), 0)
        self.assertEqual(self.store.get_messages(self.owner, cid), [])

    def test_14_oversized_message_is_clamped(self):
        cid = self.store.create_conversation(self.owner)
        huge = "x" * (self.store.MAX_MESSAGE_CHARS + 5_000)
        self.store.save_messages(self.owner, cid, [self.msg("user", huge)])
        loaded = self.store.get_messages(self.owner, cid)
        self.assertEqual(len(loaded[0]["content"]),
                         self.store.MAX_MESSAGE_CHARS)

    # -- quiz kind ---------------------------------------------------------

    def test_15_quiz_internal_kind_round_trips(self):
        cid = self.store.create_conversation(self.owner)
        self.store.save_messages(
            self.owner, cid,
            [self.msg("user", "visible"),
             self.msg("user", 'Create a 5-question quiz...',
                      kind="quiz_internal"),
             self.msg("assistant",
                      '```json\n{"questions":[]}\n```\n'
                      "<<<CAMPUSMATE_QUIZ_END>>>", kind="quiz_internal")],
        )
        loaded = self.store.get_messages(self.owner, cid)
        kinds = [m["kind"] for m in loaded]
        self.assertEqual(kinds, ["chat", "quiz_internal", "quiz_internal"])
        self.assertEqual(loaded[1]["content"],
                         'Create a 5-question quiz...')

    # -- titles ------------------------------------------------------------

    def test_16_title_derivation(self):
        cases = [
            ("", "New chat"),
            ("   ", "New chat"),
            ("# Machine Learning basics", "Machine Learning basics"),
            ("**Explain** overfitting", "Explain** overfitting"),
            ("Line one\nLine two", "Line one"),
            ("a" * 200, "a" * 48),
        ]
        for raw, expected in cases:
            self.assertEqual(self.store.derive_title(raw), expected)

    def test_17_title_truncates_on_word_boundary(self):
        title = self.store.derive_title(
            "Explain the difference between supervised and unsupervised "
            "machine learning models in detail"
        )
        self.assertLessEqual(len(title), 48)
        self.assertFalse(title.endswith(" "))
        self.assertTrue(
            title.startswith("Explain the difference between supervised")
        )

    def test_18_title_of_very_long_single_word_falls_back_to_hard_cut(self):
        word = "z" * 300
        title = self.store.derive_title(word)
        self.assertEqual(len(title), 48)

    # -- retention ---------------------------------------------------------

    def test_19_prune_keeps_newest(self):
        ids = [self.store.create_conversation(self.owner) for _ in range(5)]
        conn = self.store._connect()
        for i, cid in enumerate(ids):
            conn.execute(
                "UPDATE conversations SET updated_at=? WHERE id=?",
                (1000 + i, cid),
            )
        conn.commit()
        removed = self.store.prune_conversations(self.owner, keep=2)
        self.assertEqual(removed, 3)
        remaining = [r["id"] for r in self.store.list_conversations(self.owner)]
        self.assertEqual(remaining, [ids[4], ids[3]])

    def test_20_prune_respects_owner(self):
        for _ in range(3):
            self.store.create_conversation(self.other)
        self.assertEqual(self.store.prune_conversations(self.owner, keep=1), 0)
        self.assertEqual(self.store.conversation_count(self.other), 3)

    # -- persistence across "restart" --------------------------------------

    def test_21_data_survives_module_reload(self):
        cid = self.store.create_conversation(self.owner)
        self.store.save_messages(self.owner, cid, [self.msg("user", "persisted")])
        import importlib
        reloaded = importlib.reload(self.store)
        loaded = reloaded.get_messages(self.owner, cid)
        self.assertEqual(loaded[0]["content"], "persisted")

    def test_22_concurrent_writes_from_threads(self):
        import threading
        cid = self.store.create_conversation(self.owner)
        errors = []

        def writer(tag):
            try:
                for i in range(10):
                    self.store.save_messages(
                        self.owner, cid,
                        [self.msg("user", f"{tag}-{i}"),
                         self.msg("assistant", f"{tag}-reply-{i}")],
                    )
            except Exception as exc:  # pragma: no cover
                errors.append(exc)

        threads = [threading.Thread(target=writer, args=(t,)) for t in "AB"]
        for t in threads:
            t.start()
        for t in threads:
            t.join()
        self.assertEqual(errors, [])
        loaded = self.store.get_messages(self.owner, cid)
        self.assertLessEqual(len(loaded), 2)

    def test_23_initialize_memoises_schema_without_skipping_creation(self):
        """
        The lag fix makes ``initialize`` build the schema once per thread.

        The memo must not skip the *first* build, and must not stop a later
        path from getting its own schema, because tests and the
        ``CAMPUSMATE_HISTORY_DB`` override both switch databases at runtime.
        """

        # setUp already ran initialize() against the temporary path, so the
        # memo must already agree with it rather than claiming a stale path.
        self.assertEqual(
            self.store._local.schema_ready_for,
            self.store.get_db_path(),
        )

        # Idempotent: a second call must neither raise nor clear the memo.
        self.store.initialize()
        self.assertEqual(
            self.store._local.schema_ready_for,
            self.store.get_db_path(),
        )

        # Pointing the override at a new file must build *that* file's schema.
        second = os.path.join(self.tmp, "second.db")
        os.environ["CAMPUSMATE_HISTORY_DB"] = second
        self.store.close()
        self.store.initialize()
        self.assertEqual(self.store._local.schema_ready_for, second)

        cid = self.store.create_conversation(self.owner)
        self.store.save_messages(
            self.owner, cid, [self.msg("user", "second db")]
        )
        self.assertEqual(
            self.store.get_messages(self.owner, cid)[0]["content"],
            "second db",
        )

    def test_24_schema_survives_a_dropped_table(self):
        """
        A memoised ``initialize`` must still recover if the schema disappears
        underneath it, otherwise the skip would turn a recoverable state into a
        permanent ``no such table`` error for the rest of the thread.
        """

        self.store.initialize()
        connection = self.store._connect()
        connection.execute("DROP TABLE messages")
        connection.commit()

        # A read through the normal path would raise here if the memo were
        # trusted blindly.
        self.store.initialize()

        tables = {
            row["name"]
            for row in connection.execute(
                "SELECT name FROM sqlite_master WHERE type = 'table'"
            ).fetchall()
        }
        self.assertIn("messages", tables)

    def test_25_conversation_open_round_trip(self):
        """
        The reported bug was that clicking a stored conversation did not change
        the transcript. This covers the store half of that path end to end: the
        sidebar list, the read back, and the switch to a different conversation.
        """

        first = self.store.create_conversation(self.owner, title="First")
        self.store.save_messages(
            self.owner, first,
            [self.msg("user", "alpha question"),
             self.msg("assistant", "alpha answer")],
        )
        second = self.store.create_conversation(self.owner, title="Second")
        self.store.save_messages(
            self.owner, second,
            [self.msg("user", "beta question"),
             self.msg("assistant", "beta answer")],
        )

        rows = self.store.list_conversations(self.owner)
        self.assertEqual(len(rows), 2)
        self.assertEqual({r["id"] for r in rows}, {first, second})

        opened = self.store.get_messages(self.owner, second)
        self.assertEqual([m["content"] for m in opened],
                         ["beta question", "beta answer"])
        self.assertTrue(all(m["id"] for m in opened))
        self.assertTrue(all(m["role"] in ("user", "assistant")
                            for m in opened))

        # The outgoing conversation is still intact after the switch.
        self.assertEqual(
            len(self.store.get_messages(self.owner, first)), 2
        )

    def test_26_reading_an_unknown_conversation_is_empty_not_an_error(self):
        """A sidebar row for a deleted conversation must not raise."""

        self.assertEqual(
            self.store.get_messages(self.owner, "does-not-exist"), []
        )
        self.assertEqual(
            self.store.list_conversations("owner-with-no-history"), []
        )


if __name__ == "__main__":
    unittest.main(verbosity=2)
