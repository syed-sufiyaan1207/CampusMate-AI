"""Phase 1: per-user isolation and safe legacy reconciliation.

These tests pin the security properties that must hold before any durable
backend lands:

  * two Google identities can never read or write each other's conversations,
    messages, or memories;
  * legacy history is claimed only on an exact, verified email match, and
    shared/default scopes are quarantined instead of being merged into the
    signed-in account;
  * no installation-wide owner fallback remains in ``app.py`` and a new
    browser session does not auto-open a previous chat.

Run:  python -m unittest tests.test_owner_isolation -v
"""

import os
import shutil
import sys
import tempfile
import unittest
import uuid

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import conversation_store
import memory_retriever
import memory_store
from session_identity import SESSION_OWNER_KEY, bind_session_owner


ALICE = "google:alice-sub"
BOB = "google:bob-sub"


class IsolationTestCase(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp(prefix="campusmate_isolation_")
        self._previous_db = os.environ.get("CAMPUSMATE_HISTORY_DB")
        os.environ["CAMPUSMATE_HISTORY_DB"] = os.path.join(
            self.tmp, "history.db"
        )

        # Rebind the thread-local connection to the temporary file.
        conversation_store.close()
        conversation_store.initialize()

    def tearDown(self):
        conversation_store.close()

        if self._previous_db is None:
            os.environ.pop("CAMPUSMATE_HISTORY_DB", None)
        else:
            os.environ["CAMPUSMATE_HISTORY_DB"] = self._previous_db

        shutil.rmtree(self.tmp, ignore_errors=True)

    # -- helpers ----------------------------------------------------------

    def message(self, text, attachments=None):
        return {
            "id": uuid.uuid4().hex,
            "role": "user",
            "content": text,
            "ts": 1700000000000,
            "kind": "chat",
            "attachments": list(attachments or []),
        }

    def seed(self, owner, text="hello"):
        conversation_id = uuid.uuid4().hex
        conversation_store.create_conversation(
            owner, conversation_id, title=text
        )
        conversation_store.save_messages(
            owner,
            conversation_id,
            [
                self.message(
                    text,
                    attachments=[{"name": "notes.txt", "size": 12}],
                )
            ],
        )
        return conversation_id

    # -- cross-user isolation --------------------------------------------

    def test_conversations_are_isolated_between_google_users(self):
        alice_conversation = self.seed(ALICE, "alice secret")
        bob_conversation = self.seed(BOB, "bob secret")

        alice_ids = {
            row["id"]
            for row in conversation_store.list_conversations(ALICE)
        }
        bob_ids = {
            row["id"]
            for row in conversation_store.list_conversations(BOB)
        }

        self.assertEqual(alice_ids, {alice_conversation})
        self.assertEqual(bob_ids, {bob_conversation})
        self.assertNotIn(alice_conversation, bob_ids)
        self.assertNotIn(bob_conversation, alice_ids)

    def test_other_users_cannot_read_conversation_or_messages(self):
        bob_conversation = self.seed(BOB, "bob secret")

        self.assertIsNone(
            conversation_store.get_conversation(ALICE, bob_conversation)
        )
        self.assertEqual(
            conversation_store.get_messages(ALICE, bob_conversation), []
        )

        # The owner still sees the untouched data.
        self.assertEqual(
            conversation_store.get_conversation(
                BOB, bob_conversation
            )["id"],
            bob_conversation,
        )
        self.assertEqual(
            conversation_store.get_messages(BOB, bob_conversation)[0][
                "content"
            ],
            "bob secret",
        )

    def test_other_users_cannot_overwrite_or_delete(self):
        bob_conversation = self.seed(BOB, "bob secret")

        written = conversation_store.save_messages(
            ALICE, bob_conversation, [self.message("alice overwrite")]
        )
        self.assertEqual(written, 0)
        self.assertEqual(
            conversation_store.get_messages(BOB, bob_conversation)[0][
                "content"
            ],
            "bob secret",
        )

        self.assertFalse(
            conversation_store.delete_conversation(
                ALICE, bob_conversation
            )
        )
        self.assertIsNotNone(
            conversation_store.get_conversation(BOB, bob_conversation)
        )

    def test_new_session_starts_empty_but_can_open_history(self):
        alice_conversation = self.seed(ALICE, "previous chat")

        # Fresh browser/device session: no active pointer, empty transcript.
        new_session = {
            "active_conversation_id": None,
            "messages": [],
        }
        self.assertIsNone(new_session["active_conversation_id"])
        self.assertEqual(new_session["messages"], [])

        # History is still listed and opens on demand for the same identity.
        history = conversation_store.list_conversations(ALICE)
        self.assertEqual(
            [row["id"] for row in history], [alice_conversation]
        )
        self.assertEqual(
            conversation_store.get_messages(
                ALICE, alice_conversation
            )[0]["content"],
            "previous chat",
        )

    def test_conversation_counts_are_owner_scoped(self):
        self.seed(ALICE, "one")
        self.seed(ALICE, "two")
        self.seed(BOB, "three")

        self.assertEqual(conversation_store.conversation_count(ALICE), 2)
        self.assertEqual(conversation_store.conversation_count(BOB), 1)

    def test_memories_are_isolated_between_google_users(self):
        alice_memory = memory_store.add_memory(
            ALICE, "Alice studies computer science.", "education"
        )
        bob_memory = memory_store.add_memory(
            BOB, "Bob studies mathematics.", "education"
        )

        alice_items = memory_store.list_memories(ALICE)
        bob_items = memory_store.list_memories(BOB)

        self.assertEqual(
            [item["id"] for item in alice_items], [alice_memory]
        )
        self.assertEqual(
            [item["id"] for item in bob_items], [bob_memory]
        )

        self.assertIsNone(memory_store.get_memory(ALICE, bob_memory))
        self.assertFalse(memory_store.delete_memory(ALICE, bob_memory))
        self.assertIsNotNone(memory_store.get_memory(BOB, bob_memory))

    def test_memory_retrieval_cannot_cross_owners(self):
        memory_store.add_memory(
            ALICE, "Alice is studying machine learning.", "education"
        )
        memory_store.add_memory(
            BOB, "Bob is studying machine learning.", "education"
        )

        alice_hits = memory_retriever.retrieve_relevant_memories(
            ALICE, "machine learning"
        )
        bob_hits = memory_retriever.retrieve_relevant_memories(
            BOB, "machine learning"
        )

        self.assertTrue(alice_hits)
        self.assertTrue(bob_hits)
        self.assertTrue(
            all("Alice" in hit["content"] for hit in alice_hits)
        )
        self.assertTrue(
            all("Bob" in hit["content"] for hit in bob_hits)
        )

        alice_context = memory_retriever.build_memory_context(
            ALICE, "machine learning"
        )
        bob_context = memory_retriever.build_memory_context(
            BOB, "machine learning"
        )
        self.assertIn("Alice", alice_context)
        self.assertNotIn("Bob", alice_context)
        self.assertIn("Bob", bob_context)
        self.assertNotIn("Alice", bob_context)

    # -- legacy reconciliation -------------------------------------------

    def test_exact_verified_email_is_claimed_and_messages_survive(self):
        legacy_owner = "google:alice@example.com"
        legacy_conversation = self.seed(
            legacy_owner, "legacy alice chat"
        )

        result = conversation_store.reconcile_legacy(
            ALICE, verified_email="alice@example.com"
        )

        self.assertEqual(result["claimed"], 1)
        self.assertIsNotNone(
            conversation_store.get_conversation(
                ALICE, legacy_conversation
            )
        )

        # Conversation id, message, and attachment metadata are preserved.
        messages = conversation_store.get_messages(
            ALICE, legacy_conversation
        )
        self.assertEqual(len(messages), 1)
        self.assertEqual(messages[0]["content"], "legacy alice chat")
        self.assertEqual(messages[0]["attachments"][0]["name"], "notes.txt")

    def test_mismatched_email_never_claims_another_users_history(self):
        legacy_conversation = self.seed(
            "google:alice@example.com", "legacy alice chat"
        )

        result = conversation_store.reconcile_legacy(
            ALICE, verified_email="bob@example.com"
        )

        self.assertEqual(result["claimed"], 0)
        self.assertIsNone(
            conversation_store.get_conversation(
                ALICE, legacy_conversation
            )
        )
        self.assertIsNotNone(
            conversation_store.get_conversation(
                "google:alice@example.com", legacy_conversation
            )
        )

    def test_shared_owner_is_quarantined_not_merged(self):
        shared_conversation = self.seed(
            "shared-installation-owner", "ambiguous chat"
        )
        bob_conversation = self.seed(BOB, "bob stays put")

        result = conversation_store.reconcile_legacy(
            ALICE, verified_email="alice@example.com"
        )

        self.assertEqual(result["quarantined"], 1)
        self.assertIsNone(
            conversation_store.get_conversation(
                ALICE, shared_conversation
            )
        )
        self.assertIsNotNone(
            conversation_store.get_conversation(
                "quarantine:shared-installation-owner",
                shared_conversation,
            )
        )

        # Another Google user's data is untouched.
        self.assertIsNotNone(
            conversation_store.get_conversation(BOB, bob_conversation)
        )

    def test_unverified_email_cannot_claim_and_shared_is_quarantined(self):
        legacy_conversation = self.seed(
            "google:alice@example.com", "legacy alice chat"
        )
        shared_conversation = self.seed(
            "shared-installation-owner", "ambiguous chat"
        )

        result = conversation_store.reconcile_legacy(
            ALICE, verified_email=None
        )

        self.assertEqual(result["claimed"], 0)
        self.assertIsNone(
            conversation_store.get_conversation(
                ALICE, legacy_conversation
            )
        )
        self.assertIsNone(
            conversation_store.get_conversation(
                ALICE, shared_conversation
            )
        )
        self.assertIsNotNone(
            conversation_store.get_conversation(
                "google:alice@example.com", legacy_conversation
            )
        )

    def test_reconciliation_is_idempotent(self):
        self.seed("google:alice@example.com", "legacy alice chat")
        self.seed("shared-installation-owner", "ambiguous chat")

        first = conversation_store.reconcile_legacy(
            ALICE, verified_email="alice@example.com"
        )
        second = conversation_store.reconcile_legacy(
            ALICE, verified_email="alice@example.com"
        )

        self.assertEqual(first, {"claimed": 1, "quarantined": 1})
        self.assertEqual(second, {"claimed": 0, "quarantined": 0})

    def test_memories_use_the_same_reconciliation_rules(self):
        legacy_memory = memory_store.add_memory(
            "google:alice@example.com", "legacy alice memory"
        )
        shared_memory = memory_store.add_memory(
            "shared-installation-owner", "ambiguous memory"
        )

        result = memory_store.reconcile_legacy(
            ALICE, verified_email="alice@example.com"
        )

        self.assertEqual(result, {"claimed": 1, "quarantined": 1})
        self.assertIsNotNone(memory_store.get_memory(ALICE, legacy_memory))
        self.assertIsNone(memory_store.get_memory(ALICE, shared_memory))
        self.assertIsNotNone(
            memory_store.get_memory(
                "quarantine:shared-installation-owner", shared_memory
            )
        )


# -- session binding -------------------------------------------------------


class SessionBindingTestCase(unittest.TestCase):
    def test_new_session_is_bound_to_owner(self):
        state = {}

        bind_session_owner(state, ALICE)

        self.assertEqual(state["owner_id"], ALICE)
        self.assertEqual(state[SESSION_OWNER_KEY], ALICE)

    def test_same_owner_keeps_session_state(self):
        state = {}

        bind_session_owner(state, ALICE)
        state["messages"] = [{"role": "user", "content": "hello"}]
        state["active_conversation_id"] = "conversation-1"

        bind_session_owner(state, ALICE)

        self.assertEqual(
            state["messages"], [{"role": "user", "content": "hello"}]
        )
        self.assertEqual(state["active_conversation_id"], "conversation-1")

    def test_switching_owner_clears_every_user_scoped_key(self):
        state = {}

        bind_session_owner(state, ALICE)
        state.update(
            {
                "messages": [{"role": "user", "content": "alice secret"}],
                "conversations": [{"id": "conversation-1"}],
                "active_conversation_id": "conversation-1",
                "stream_queue": object(),
                "stream_buffer": "partial alice reply",
                "stream_request_id": "request-1",
                "last_processed_request_id": "request-1",
                "pending": True,
                "quiz_internal_ids": {"message-1"},
                "restore_error": True,
                "legacy_reconciled": True,
                "voice_client_secret": "voice-token",
                "voice_request_id": "voice-request",
                "voice_client_secret_error": "voice error",
                "user_email": "alice@example.com",
                "user_name": "Alice",
            }
        )

        bind_session_owner(state, BOB)

        for key in (
            "messages",
            "conversations",
            "active_conversation_id",
            "stream_queue",
            "stream_buffer",
            "stream_request_id",
            "last_processed_request_id",
            "pending",
            "quiz_internal_ids",
            "restore_error",
            "legacy_reconciled",
            "voice_client_secret",
            "voice_request_id",
            "voice_client_secret_error",
            "user_email",
            "user_name",
        ):
            self.assertNotIn(key, state)

        self.assertEqual(state["owner_id"], BOB)
        self.assertEqual(state[SESSION_OWNER_KEY], BOB)

    def test_empty_owner_is_rejected(self):
        with self.assertRaises(ValueError):
            bind_session_owner({}, "")


# -- app-level guarantees (static, because import starts Streamlit) ------


def _app_source():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    with open(os.path.join(root, "app.py"), encoding="utf-8") as handle:
        return handle.read()


class AppContractTestCase(unittest.TestCase):
    def test_owner_is_derived_from_google_sub_not_frontend(self):
        source = _app_source()

        self.assertIn(
            'bind_session_owner(st.session_state, f"google:{user_sub}")',
            source,
        )
        self.assertNotIn("_resolve_owner_id", source)
        self.assertNotIn("CAMPUSMATE_OWNER_ID", source)

    def test_new_session_does_not_auto_open_previous_chat(self):
        source = _app_source()

        self.assertNotIn("history_restored", source)
        self.assertNotIn("_open_conversation(existing[0]", source)

    def test_auth_gate_runs_before_storage_initialization(self):
        source = _app_source()

        auth_gate = source.index("if not st.user.is_logged_in:")
        reconcile = source.index("_reconcile_legacy_history()")
        self.assertLess(auth_gate, reconcile)

    def test_logout_clears_state_before_provider_redirect(self):
        source = _app_source()

        self.assertIn("st.session_state.clear()", source)
        self.assertLess(
            source.index("st.session_state.clear()"),
            source.index("st.logout()"),
        )


if __name__ == "__main__":
    unittest.main()
