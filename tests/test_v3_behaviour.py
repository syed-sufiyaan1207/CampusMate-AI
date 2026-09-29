"""Tests for the V3 Chat History behaviour added on top of the store.

These cover the pieces that are easy to regress and expensive to notice:

* attachment *metadata* is stored while the file body never is
* quiz-internal marking survives a round trip
* title and preview derivation behave on real user text
* sanitisation cannot be tricked into smuggling extra payloads to Gemini
"""

import os
import sqlite3
import tempfile
import unittest
import uuid

import conversation_store as store


class _StoreCase(unittest.TestCase):
    def setUp(self):
        self._dir = tempfile.TemporaryDirectory()
        self._prev = os.environ.get("CAMPUSMATE_HISTORY_DB")
        os.environ["CAMPUSMATE_HISTORY_DB"] = os.path.join(
            self._dir.name, "history.db"
        )
        store.initialize()
        self.owner = "owner-" + uuid.uuid4().hex
        self.cid = store.create_conversation(self.owner)

    def tearDown(self):
        store.close()
        if self._prev is None:
            os.environ.pop("CAMPUSMATE_HISTORY_DB", None)
        else:
            os.environ["CAMPUSMATE_HISTORY_DB"] = self._prev
        self._dir.cleanup()


class AttachmentMetadataTest(_StoreCase):
    def test_metadata_round_trips(self):
        store.save_messages(
            self.owner,
            self.cid,
            [
                {
                    "role": "user",
                    "content": "summarise this",
                    "attachments": [
                        {
                            "name": "notes.pdf",
                            "type": "application/pdf",
                            "size": 2048,
                        }
                    ],
                }
            ],
        )
        stored = store.get_messages(self.owner, self.cid)
        self.assertEqual(
            stored[0]["attachments"],
            [{"name": "notes.pdf", "type": "application/pdf", "size": 2048}],
        )

    def test_file_body_is_never_persisted(self):
        secret = "JVBERi0xLjQK"
        store.save_messages(
            self.owner,
            self.cid,
            [
                {
                    "role": "user",
                    "content": "read it",
                    "attachments": [
                        {
                            "name": "doc.pdf",
                            "type": "application/pdf",
                            "size": 10,
                            "data": secret,
                            "content": secret,
                        }
                    ],
                }
            ],
        )
        row = store.get_messages(self.owner, self.cid)[0]
        self.assertNotIn("data", row["attachments"][0])
        self.assertNotIn("content", row["attachments"][0])

        with open(store.get_db_path(), "rb") as handle:
            blob = handle.read()
        self.assertNotIn(secret.encode(), blob)

    def test_malformed_attachment_values_are_dropped(self):
        store.save_messages(
            self.owner,
            self.cid,
            [
                {
                    "role": "user",
                    "content": "x",
                    "attachments": [
                        {"name": "", "type": "text/plain", "size": 1},
                        {"name": "a.txt", "type": "text/plain", "size": -4},
                        {"name": "b.txt", "type": "text/plain", "size": "12"},
                        "not-a-dict",
                        {"type": "text/plain", "size": 3},
                    ],
                }
            ],
        )
        self.assertEqual(
            store.get_messages(self.owner, self.cid)[0]["attachments"], []
        )

    def test_attachments_cap_enforced(self):
        entries = [
            {"name": "f{}.txt".format(i), "type": "text/plain", "size": 1}
            for i in range(20)
        ]
        store.save_messages(
            self.owner,
            self.cid,
            [{"role": "user", "content": "x", "attachments": entries}],
        )
        stored = store.get_messages(self.owner, self.cid)[0]["attachments"]
        self.assertEqual(len(stored), store.MAX_ATTACHMENTS_PER_MESSAGE)

    def test_corrupt_attachments_column_does_not_break_loading(self):
        store.save_messages(
            self.owner,
            self.cid,
            [{"role": "user", "content": "hello"}],
        )
        conn = sqlite3.connect(store.get_db_path())
        conn.execute("UPDATE messages SET attachments = ?", ("{not json",))
        conn.commit()
        conn.close()

        messages = store.get_messages(self.owner, self.cid)
        self.assertEqual(len(messages), 1)
        self.assertEqual(messages[0]["attachments"], [])

    def test_gemini_payload_excludes_everything_but_role_and_content(self):
        store.save_messages(
            self.owner,
            self.cid,
            [
                {
                    "role": "user",
                    "content": "hi",
                    "attachments": [
                        {"name": "a.pdf", "type": "application/pdf", "size": 9}
                    ],
                }
            ],
        )
        message = store.get_messages(self.owner, self.cid)[0]
        self.assertEqual(
            set(store._to_backend_shape(message)), {"role", "content"}
        )


class QuizInternalTest(_StoreCase):
    def test_pair_stays_hidden_after_reload(self):
        store.save_messages(
            self.owner,
            self.cid,
            [
                {"role": "user", "content": "Explain gradient descent"},
                {"role": "assistant", "content": "Sure, here is the idea."},
                {
                    "role": "user",
                    "content": "Return JSON only. [[QUIZ]]",
                    "kind": store.KIND_QUIZ_INTERNAL,
                },
                {
                    "role": "assistant",
                    "content": '[[QUIZ]]{"questions":[]}',
                    "kind": store.KIND_QUIZ_INTERNAL,
                },
            ],
        )

        reloaded = store.get_messages(self.owner, self.cid)
        self.assertEqual(
            [m["kind"] for m in reloaded],
            [
                store.KIND_CHAT,
                store.KIND_CHAT,
                store.KIND_QUIZ_INTERNAL,
                store.KIND_QUIZ_INTERNAL,
            ],
        )

        visible = [m for m in reloaded if m["kind"] == store.KIND_CHAT]
        self.assertEqual(len(visible), 2)
        self.assertNotIn("QUIZ", " ".join(m["content"] for m in visible))

    def test_unknown_kind_downgrades_to_chat(self):
        message = store.sanitize_message(
            {"role": "user", "content": "hi", "kind": "something-else"}
        )
        self.assertEqual(message["kind"], store.KIND_CHAT)

    def test_missing_kind_defaults_to_chat(self):
        message = store.sanitize_message({"role": "user", "content": "hi"})
        self.assertEqual(message["kind"], store.KIND_CHAT)


class TitleTest(unittest.TestCase):
    def test_title_from_question(self):
        self.assertEqual(
            store.derive_title("What is a neural network?"),
            "What is a neural network?",
        )

    def test_blank_question_falls_back(self):
        self.assertEqual(store.derive_title("   "), store.DEFAULT_TITLE)

    def test_title_is_single_line(self):
        title = store.derive_title("line one\nline two\nline three")
        self.assertNotIn("\n", title)

    def test_title_is_bounded(self):
        title = store.derive_title("word " * 200)
        self.assertLessEqual(len(title), store.TITLE_MAX_CHARS + 1)


class TriggerContractTest(unittest.TestCase):
    """`default` must never shadow a trigger.

    Streamlit builds the component result as ``{**trigger_vals, **state_vals}``,
    and ``default`` seeds ``state_vals``. A trigger name listed in ``default``
    therefore always reads back as ``None`` and the action silently never
    reaches Python.
    """

    TRIGGERS = (
        "submitted_prompt",
        "file_uploaded",
        "clear_requested",
        "new_conversation",
        "open_conversation",
        "delete_conversation",
        "persist_signal",
        "quiz_context",
    )

    def _defaults(self):
        """Read the ``default`` mapping without importing the component.

        Importing ``campusmate_ui`` registers the component against the package
        manifest, which only resolves inside a Streamlit script run. The
        mapping is a literal, so parsing it is both sufficient and immune to
        that coupling.
        """
        import ast

        path = os.path.join(
            os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
            "campusmate_ui",
            "__init__.py",
        )
        with open(path, "r", encoding="utf-8") as handle:
            tree = ast.parse(handle.read())

        for node in ast.walk(tree):
            if not isinstance(node, ast.Call):
                continue
            if not any(
                kw.arg == "default" and isinstance(kw.value, ast.Dict)
                for kw in node.keywords
            ):
                continue
            for kw in node.keywords:
                if kw.arg == "default":
                    return ast.literal_eval(kw.value)

        self.fail("no `default` mapping found in campusmate_ui/__init__.py")

    def test_defaults_contain_no_trigger_names(self):
        defaults = self._defaults()
        for name in self.TRIGGERS:
            self.assertNotIn(name, defaults)

    def test_defaults_cover_persisted_state(self):
        defaults = self._defaults()
        self.assertIn("theme", defaults)
        self.assertIn("uploaded_file", defaults)

    def test_open_conversation_trigger_survives_defaults(self):
        from streamlit.components.v2.bidi_component.serialization import (
            BidiComponentSerde,
        )
        from streamlit.components.v2.bidi_component.state import ComponentResult

        defaults = self._defaults()
        state_vals = dict(BidiComponentSerde(default=defaults).deserialize(None))
        trigger_vals = {name: None for name in self.TRIGGERS}
        trigger_vals["open_conversation"] = {
            "id": "conv-7",
            "quizActive": False,
        }

        result = ComponentResult(state_vals, trigger_vals)
        self.assertEqual(
            result.open_conversation, {"id": "conv-7", "quizActive": False}
        )


class PreviewTest(unittest.TestCase):
    def test_preview_is_bounded(self):
        self.assertLessEqual(
            len(store._derive_preview("x" * 5000)),
            store.PREVIEW_MAX_CHARS + 1,
        )

    def test_preview_collapses_whitespace(self):
        self.assertNotIn("\n", store._derive_preview("a\n\nb   c"))


if __name__ == "__main__":
    unittest.main()
