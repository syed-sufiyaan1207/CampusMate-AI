import streamlit as st

# =========================
# CREATOR ACCESS
# =========================

MAINTENANCE_MODE = False

CREATOR_EMAIL = str(
    st.secrets.get("CREATOR_EMAIL", "")
).strip().lower()


creator_logged_in = (
    bool(getattr(st.user, "is_logged_in", False))
    and str(getattr(st.user, "email", "")).strip().lower()
    == CREATOR_EMAIL
)

if MAINTENANCE_MODE and not creator_logged_in:
    st.set_page_config(
        page_title="CampusMate AI ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Maintenance",
        page_icon="??",
        layout="centered",
    )

    st.markdown(
        """
        <style>
        #MainMenu, footer, header {
            visibility: hidden;
        }

        [data-testid="stAppViewContainer"] {
            background: #09090b;
        }

        .block-container {
            max-width: 760px;
            padding-top: 15vh;
        }

        .maintenance-box {
            text-align: center;
        }

        .maintenance-icon {
            font-size: 64px;
            margin-bottom: 20px;
        }

        .maintenance-title {
            color: #fafafa;
            font-size: 44px;
            font-weight: 750;
            letter-spacing: -1.5px;
            margin-bottom: 15px;
        }

        .maintenance-text {
            color: #a1a1aa;
            font-size: 17px;
            line-height: 1.7;
        }

        .maintenance-status {
            display: inline-block;
            padding: 8px 15px;
            border-radius: 999px;
            background: #18181b;
            border: 1px solid #27272a;
            color: #a1a1aa;
            font-size: 12px;
            letter-spacing: 1px;
            margin-bottom: 25px;
        }

        .maintenance-status span {
            color: #f59e0b;
        }
        </style>
        """,
        unsafe_allow_html=True,
    )

    st.markdown(
        '<div class="maintenance-box">',
        unsafe_allow_html=True,
    )
    st.markdown("&#127891;", unsafe_allow_html=True)
    st.markdown(
        '<div class="maintenance-status">&#128308; &nbsp; CAMPUSMATE &middot; MAINTENANCE</div>',
        unsafe_allow_html=True,
    )

    st.markdown(
        '<div class="maintenance-title">We\'re upgrading CampusMate.</div>',
        unsafe_allow_html=True,
    )

    st.markdown(
        """
        <div class="maintenance-text">
            CampusMate is currently under maintenance while we work on
            improvements behind the scenes.<br>
            We'll be back soon with a faster and better experience.
        </div>
        """,
        unsafe_allow_html=True,
    )

    st.markdown(
        """
        <div style="
            margin-top:35px;
            color:#71717a;
            font-size:13px;
        ">
            <strong style="color:#d4d4d8;">CampusMate AI</strong>
            Ãƒâ€šÃ‚Â· Your college study buddy
        </div>
        """,
        unsafe_allow_html=True,
    )

    st.markdown("</div>", unsafe_allow_html=True)

    st.button(
        "Creator access",
        on_click=st.login,
        type="secondary",
    )

    st.stop()


# =========================
# NORMAL CAMPUSMATE APP
# =========================

from concurrent.futures import ThreadPoolExecutor
from queue import Empty, Queue
from io import BytesIO
import base64
import os
import time
import uuid

import conversation_store
from backend import MODEL_NAMES, client, stream_gemini_response
from memory_store import add_memory
from memory_commands import detect_memory_command, execute_memory_command

try:
    from pypdf import PdfReader
except ImportError:
    PdfReader = None
from campusmate_ui import campusmate_ui

st.set_page_config(
    page_title="CampusMate AI",
    page_icon="??",
    layout="wide",
    initial_sidebar_state="collapsed",
)

st.markdown(
    """
    <style>
        #MainMenu, footer, header {
            visibility: hidden;
        }

        [data-testid="stAppViewContainer"] {
            padding: 0;
        }

        [data-testid="stMainBlockContainer"] {
            padding: 0;
            max-width: none;
        }

        [data-testid="stVerticalBlock"] {
            gap: 0;
        }

        iframe {
            border: 0 !important;
        }
    </style>
    """,
    unsafe_allow_html=True,
)


@st.cache_resource
def get_executor():
    return ThreadPoolExecutor(max_workers=2)


def handle_memory_command(user_message: str, owner_id: str) -> str | None:
    """Handle explicit remember/forget commands without breaking normal chat."""

    command = detect_memory_command(user_message)

    if not command:
        return None

    action, content = command

    try:
        if action == "remember":
            add_memory(
                owner_id=owner_id,
                category="important",
                content=content,
                source="user",
            )
            return f'I’ll remember this: "{content}"'

        result = execute_memory_command(
            owner_id=owner_id,
            command=command,
        )

        return result or "Done."

    except Exception:
        return "I couldn't update your memory right now, but your normal chat still works."


def run_gemini_stream(
    messages_snapshot,
    output_queue,
    file_context=None,
    uploaded_file=None,
):
    try:
        for chunk in stream_gemini_response(
            messages_snapshot,
            file_context=file_context,
            uploaded_file=uploaded_file,
        ):
            output_queue.put(("chunk", chunk))
    except Exception as e:
        output_queue.put(("error", str(e)))
    finally:
        output_queue.put(("done", None))


def run_memory_extraction(user_message: str, owner_id: str) -> None:
    """Extract and store useful long-term memories without blocking chat."""

    if not user_message.strip():
        return

    try:
        from memory_pipeline import extract_and_store_memories

        extract_and_store_memories(
            client=client,
            model_name=MODEL_NAMES[0],
            user_message=user_message,
            owner_id=owner_id,
        )
    except Exception:
        # Memory must never break normal CampusMate chat.
        pass


if "messages" not in st.session_state:
    st.session_state.messages = []

if "stream_queue" not in st.session_state:
    st.session_state.stream_queue = None

if "stream_buffer" not in st.session_state:
    st.session_state.stream_buffer = ""

if "stream_request_id" not in st.session_state:
    st.session_state.stream_request_id = None

if "last_processed_request_id" not in st.session_state:
    st.session_state.last_processed_request_id = None

# =================================================================
# V3 CHAT HISTORY - SESSION STATE
# =================================================================
# The transcript above is always the *active* conversation, so the existing
# data contract with the component is unchanged. Everything conversation-shaped
# lives in the SQLite store; the keys below are just this session's pointer
# into it.

def _resolve_owner_id() -> str:
    """Return a stable, server-side owner scope for this deployment.

    Why not a per-session random id: a browser refresh starts a *new* Streamlit
    session, so a session-scoped id would orphan every previously saved
    conversation and make the core promise of V3 - history survives a refresh -
    false. Why not a browser-stored id either: that would be client-controlled
    and trivially forgeable, i.e. fake authentication.

    So the id is generated once on the server and persisted next to the
    database, outside the repository. It scopes rows to this installation. It
    is explicitly NOT a cross-device identity, and it is not used to
    authenticate anything.

    When real authentication lands, replace the body of this function with
    ``st.user.email`` (or a stable user id). The stored rows need no migration:
    they are already keyed by whatever this returns, so the only change is that
    a future multi-user deployment gets one scope per user instead of one per
    installation.
    """

    configured = str(
        os.environ.get("CAMPUSMATE_OWNER_ID", "")
    ).strip()
    if configured:
        return configured

    path = os.path.join(
        os.path.dirname(conversation_store.get_db_path()),
        "owner_id",
    )

    try:
        with open(path, "r", encoding="utf-8") as handle:
            existing = handle.read().strip()
            if existing:
                return existing
    except OSError:
        pass

    generated = uuid.uuid4().hex

    try:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        # Exclusive create: if another session won the race, adopt its value
        # so both sessions converge on a single scope.
        with open(path, "x", encoding="utf-8") as handle:
            handle.write(generated)
        return generated
    except FileExistsError:
        try:
            with open(path, "r", encoding="utf-8") as handle:
                return handle.read().strip() or generated
        except OSError:
            return generated
    except OSError:
        # A read-only install still works; history just will not survive a
        # restart on this machine.
        return generated


if "owner_id" not in st.session_state:
    st.session_state.owner_id = _resolve_owner_id()

if "conversations" not in st.session_state:
    st.session_state.conversations = []

if "active_conversation_id" not in st.session_state:
    # None means "a fresh, not-yet-persisted chat". The row is created lazily
    # on the first user message so empty conversations are never stored.
    st.session_state.active_conversation_id = None

if "pending" not in st.session_state:
    # Explicit busy flag. The frontend no longer infers this from the last
    # message's role, which would lock the composer for a restored transcript
    # that legitimately ends with a user message.
    st.session_state.pending = False

if "quiz_internal_ids" not in st.session_state:
    # Message ids stamped kind="quiz_internal". Remembered by id (not index) so
    # the marking survives later appends within the session.
    st.session_state.quiz_internal_ids = set()

if "restore_error" not in st.session_state:
    st.session_state.restore_error = None


def _owner() -> str:
    """The current session's owner scope.

    Read through this accessor rather than a module global on purpose. A
    module-level value is shared by every Streamlit session on the server, so
    two people using the app at once would overwrite each other's scope and
    could be served each other's conversations. Streamlit session state is the
    only per-session store available here.
    """

    return st.session_state.owner_id


def _is_streaming() -> bool:
    return st.session_state.stream_queue is not None


def _make_id() -> str:
    return uuid.uuid4().hex


def _now_ms() -> int:
    return int(time.time() * 1000)


def _refresh_conversations() -> None:
    """Reload sidebar metadata from the store.

    Pruning happens *before* the list is read. The other order would let the
    sidebar keep showing a conversation that was just deleted for the length of
    one tick, which is visible as a row that refuses to open.
    """

    owner = _owner()

    conversation_store.prune_conversations(
        owner, conversation_store.DEFAULT_KEEP
    )
    st.session_state.conversations = conversation_store.list_conversations(
        owner, limit=conversation_store.SIDEBAR_LIMIT
    )


def _new_message(role: str, content: str, attachments=None) -> dict:
    return {
        "id": _make_id(),
        "role": role,
        "content": content,
        "ts": _now_ms(),
        "kind": conversation_store.KIND_CHAT,
        "attachments": list(attachments or []),
    }


def _inherit_quiz_kind(role: str) -> str:
    """Kind for a message about to be appended.

    A quiz generation round is a request/response *pair*, but only the request
    index is known in advance. Rather than waiting for the browser to report
    the reply's index - by which point the raw JSON would already have been
    written to disk once as a normal message - the reply inherits the kind of
    the message it answers. That way the pair is marked before the first chunk
    is persisted, and there is no window in which raw quiz traffic is stored as
    ordinary chat.
    """

    if role != "assistant":
        return conversation_store.KIND_CHAT

    messages = st.session_state.messages

    if not messages:
        return conversation_store.KIND_CHAT

    previous = messages[-1]

    if previous.get("kind") == conversation_store.KIND_QUIZ_INTERNAL:
        return conversation_store.KIND_QUIZ_INTERNAL

    return conversation_store.KIND_CHAT


def _quiz_gemini_visible(message: dict) -> bool:
    return message.get("kind") != conversation_store.KIND_QUIZ_INTERNAL


def _snapshot_for_gemini() -> list[dict]:
    """Build the Gemini payload.

    Two guarantees:
      1. Exactly the keys ``backend.py`` reads - role and content.
      2. Quiz-internal messages are excluded, so raw quiz JSON and the
         sentinel can never be replayed into model context.
    """

    return [
        {"role": m["role"], "content": m["content"]}
        for m in st.session_state.messages
        if _quiz_gemini_visible(m)
    ]


def _upsert_assistant_message() -> None:
    """Point the trailing assistant message at the live stream buffer.

    Creates it on the first chunk. The kind is inherited from the message being
    answered, so a quiz reply is marked internal from its very first chunk
    rather than only after the browser reports its index.
    """

    messages = st.session_state.messages

    if messages and messages[-1]["role"] == "assistant":
        messages[-1]["content"] = st.session_state.stream_buffer
        return

    message = _new_message("assistant", st.session_state.stream_buffer)
    message["kind"] = _inherit_quiz_kind("assistant")
    messages.append(message)

    if message["kind"] == conversation_store.KIND_QUIZ_INTERNAL:
        st.session_state.quiz_internal_ids.add(message["id"])


def _stamp_quiz_internal(indices) -> int:
    """Mark the reported message indices as quiz-internal. Idempotent.

    Indices come from the frontend, which is the only place that knows which
    messages belong to a quiz generation round. They are stored as message ids
    so the marking keeps applying as the transcript grows.
    """

    if not indices:
        return 0

    messages = st.session_state.messages
    stamped = st.session_state.quiz_internal_ids
    count = 0

    for raw_index in indices:
        try:
            index = int(raw_index)
        except (TypeError, ValueError):
            continue
        if index < 0 or index >= len(messages):
            continue
        message = messages[index]
        message["kind"] = conversation_store.KIND_QUIZ_INTERNAL
        message_id = message.get("id")
        if message_id:
            stamped.add(message_id)
        count += 1

    return count


def _ensure_active_conversation() -> str:
    """Return the active conversation id, creating the row if needed."""

    conversation_id = st.session_state.active_conversation_id

    if conversation_id:
        return conversation_id

    conversation_id = conversation_store.create_conversation(
        _owner(), title=conversation_store.DEFAULT_TITLE
    )
    st.session_state.active_conversation_id = conversation_id
    _refresh_conversations()

    return conversation_id


def _persist_active_conversation() -> None:
    """Write the active transcript. Called on discrete events only.

    Never called from the 0.15s fragment tick: this function is invoked on
    assistant-turn completion, on the frontend persist signal, and around
    conversation lifecycle changes.
    """

    conversation_id = st.session_state.active_conversation_id

    if not conversation_id:
        return

    messages = st.session_state.messages

    if not messages:
        # Never store an empty conversation. Drop the row instead so repeated
        # "New chat" presses do not litter the sidebar.
        conversation_store.delete_conversation(_owner(), conversation_id)
        st.session_state.active_conversation_id = None
        st.session_state.quiz_internal_ids = set()
        _refresh_conversations()
        return

    conversation_store.save_messages(_owner(), conversation_id, messages)

    first_user = next(
        (m["content"] for m in messages if m["role"] == "user"),
        None,
    )
    if first_user:
        conversation_store.update_conversation(
            _owner(),
            conversation_id,
            title=conversation_store.derive_title(first_user),
            preview=first_user,
            first_message=first_user,
        )

    _refresh_conversations()


def _reset_stream_state() -> None:
    st.session_state.stream_queue = None
    st.session_state.stream_buffer = ""
    st.session_state.stream_request_id = None
    st.session_state.pending = False


def _open_conversation(conversation_id: str) -> bool:
    """Switch the active conversation. Refuses while streaming."""

    if not conversation_id or _is_streaming():
        return False

    if conversation_id == st.session_state.active_conversation_id:
        return True

    # Save the outgoing conversation first so nothing is lost on a switch.
    _persist_active_conversation()

    messages = conversation_store.get_messages(_owner(), conversation_id)
    if not messages:
        return False

    st.session_state.messages = messages
    st.session_state.active_conversation_id = conversation_id
    st.session_state.quiz_internal_ids = {
        m["id"]
        for m in messages
        if m.get("kind") == conversation_store.KIND_QUIZ_INTERNAL
    }
    st.session_state.stream_buffer = ""
    st.session_state.pending = False
    _refresh_conversations()

    return True


def _start_new_conversation() -> None:
    """Keep history, start clean. The row is created on first message."""

    _persist_active_conversation()

    st.session_state.messages = []
    st.session_state.active_conversation_id = None
    st.session_state.quiz_internal_ids = set()
    _reset_stream_state()
    _refresh_conversations()


def _delete_conversation(conversation_id: str) -> bool:
    """Delete exactly one conversation, then open a clean chat."""

    if not conversation_id or _is_streaming():
        return False

    conversation_store.delete_conversation(_owner(), conversation_id)

    if st.session_state.active_conversation_id == conversation_id:
        st.session_state.messages = []
        st.session_state.active_conversation_id = None
        st.session_state.quiz_internal_ids = set()
        _reset_stream_state()

    _refresh_conversations()

    return True


def extract_uploaded_file(file_name, file_data):
    """Extract text from a browser-uploaded PDF or TXT file."""

    if not file_name or not file_data:
        return None

    try:
        if "," in file_data:
            _, encoded = file_data.split(",", 1)
        else:
            encoded = file_data

        raw_bytes = base64.b64decode(encoded)

        if file_name.lower().endswith(".txt"):
            return raw_bytes.decode(
                "utf-8",
                errors="ignore",
            ).strip()[:60000]

        if file_name.lower().endswith(".pdf"):
            if PdfReader is None:
                return None

            reader = PdfReader(BytesIO(raw_bytes))
            pages = []

            for page in reader.pages:
                pages.append(page.extract_text() or "")

            return "\n\n".join(pages).strip()[:60000]

        return None

    except Exception:
        return None


@st.fragment(run_every=0.15, key="campusmate_chat")
def campusmate_chat():

    result = campusmate_ui(
        messages=st.session_state.messages,
        profile_name="Sufi",
        college="M.S. Ramaiah",
        model_name="gemini-3.1-flash-lite",
        conversations=st.session_state.conversations,
        active_conversation_id=st.session_state.active_conversation_id,
        pending=st.session_state.pending,
    )

    def trigger(name):
        return getattr(result, name, None) if result else None

    submitted = trigger("submitted_prompt")

    # Two separate quiz reports, and the distinction is the whole point.
    #
    # `quiz_context` arrives *before* the assistant reply exists, carrying the
    # request baselines the browser already knows. Stamping on this signal
    # means the request is marked internal before any chunk is written.
    #
    # `persist_signal` arrives after the turn completes and is kept as an
    # idempotent safety net. Relying on it alone would write the raw quiz JSON
    # to disk once as an ordinary message, and if the app were closed in that
    # window the raw prompt would come back permanently visible and would be
    # replayed into Gemini context on the next request.
    quiz_context = trigger("quiz_context")
    if quiz_context:
        _stamp_quiz_internal(
            (quiz_context or {}).get("baselines") or []
        )

    persist_signal = trigger("persist_signal")
    if persist_signal:
        _stamp_quiz_internal(
            (persist_signal or {}).get("quizInternalIndices") or []
        )

    submitted_file = None

    if submitted and submitted.get("file_data"):
        submitted_file = {
            "name": submitted.get("file_name"),
            "data": submitted.get("file_data"),
            "type": submitted.get(
                "file_type",
                "application/pdf",
            ),
            "text": submitted.get("text", ""),
        }

    # Only the metadata travels into the stored transcript. The base64 body is
    # used for this one Gemini request and then discarded; persisting it would
    # put uploaded documents into the history database.
    attachments = []
    if submitted and submitted.get("file_name"):
        attachments.append(
            {
                "name": submitted.get("file_name"),
                "type": submitted.get("file_type")
                or "application/octet-stream",
                "size": submitted.get("file_size") or 0,
            }
        )

    file_context = st.session_state.get(
        "uploaded_file_context"
    )

    # ---- conversation lifecycle triggers -----------------------------
    # A quiz is live only in the browser, so the frontend tells us it is
    # busy. Streaming is detected here. Either one blocks switching, which
    # prevents chunks from being routed into a different transcript.
    new_requested = trigger("new_conversation")
    open_requested = trigger("open_conversation")
    delete_requested = trigger("delete_conversation")
    clear_requested = trigger("clear_requested")

    lifecycle_blocked = _is_streaming()
    quiz_live = any(
        (payload or {}).get("quizActive")
        for payload in (new_requested, open_requested, delete_requested)
    )

    if not lifecycle_blocked and not quiz_live:
        if open_requested:
            _open_conversation((open_requested or {}).get("id") or "")

        if new_requested:
            _start_new_conversation()

        if delete_requested:
            _delete_conversation(
                (delete_requested or {}).get("id") or ""
            )

        # Clear Chat is the sidebar's destructive action: it deletes only the
        # active conversation and then opens a clean chat.
        if clear_requested:
            _delete_conversation(
                st.session_state.active_conversation_id or ""
            )

    if submitted and (submitted.get("text") or submitted_file):
        request_id = submitted.get("id")

        if (
            request_id
            and request_id != st.session_state.last_processed_request_id
            and st.session_state.stream_queue is None
        ):
            question = submitted.get("text", "").strip()

            if not question and submitted_file:
                question = "Analyze the uploaded file and explain its contents clearly."

            memory_command_response = None

            if question and not submitted_file:
                memory_command_response = handle_memory_command(
                    question,
                    _owner(),
                )

            st.session_state.last_processed_request_id = request_id
            st.session_state.stream_request_id = request_id
            st.session_state.stream_buffer = ""
            st.session_state.pending = True

            # Create the conversation row lazily: an empty chat is never
            # written to the store.
            _ensure_active_conversation()

            st.session_state.messages.append(
                _new_message("user", question, attachments)
            )

            if memory_command_response is not None:
                st.session_state.messages.append(
                    _new_message("assistant", memory_command_response)
                )
                _persist_active_conversation()
                st.session_state.pending = False
                st.session_state.stream_request_id = None
                st.session_state.stream_buffer = ""
                st.session_state.stream_queue = None
                st.session_state.stream_thread = None
                st.rerun()

            # V4 memory extraction runs in the background.
            # Uploaded-file contents are not saved as memories.
            if question and not submitted_file:
                get_executor().submit(
                    run_memory_extraction,
                    question,
                    _owner(),
                )

            messages_snapshot = _snapshot_for_gemini()

            # V4 memory retrieval: provide relevant long-term memories
            # to Gemini without exposing them in the visible chat.
            if question and not submitted_file:
                try:
                    from memory_retriever import build_memory_context

                    memory_context = build_memory_context(
                        owner_id=_owner(),
                        user_message=question,
                    )

                    if memory_context:
                        messages_snapshot.insert(
                            0,
                            {
                                "role": "user",
                                "content": (
                                    "[SYSTEM MEMORY CONTEXT]\n"
                                    + memory_context
                                    + "\n[END SYSTEM MEMORY CONTEXT]"
                                ),
                            },
                        )
                except Exception:
                    # Memory retrieval must never break normal chat.
                    pass

            output_queue = Queue()
            st.session_state.stream_queue = output_queue

            get_executor().submit(
                run_gemini_stream,
                messages_snapshot,
                output_queue,
                file_context,
                submitted_file,
            )

    output_queue = st.session_state.stream_queue

    if output_queue is not None:
        finished = False

        while True:
            try:
                event, value = output_queue.get_nowait()
            except Empty:
                break

            if event == "chunk":
                st.session_state.stream_buffer += value
                _upsert_assistant_message()

            elif event == "error":
                st.session_state.stream_buffer = (
                    "?? **Gemini error:**\n\n"
                    f"```text\n{value}\n```"
                )
                _upsert_assistant_message()

            elif event == "done":
                finished = True

        if finished:
            st.session_state.stream_queue = None
            st.session_state.stream_request_id = None
            st.session_state.pending = False

            # Discrete event: the assistant turn is complete, so this is a
            # safe point to write. Never done on an intermediate tick.
            _persist_active_conversation()

    if persist_signal and not _is_streaming():
        # The frontend's own completion signal, which also carries the quiz
        # indices. Idempotent, so a duplicate is harmless.
        _persist_active_conversation()


conversation_store.initialize()
_refresh_conversations()

if not st.session_state.get("history_restored"):
    st.session_state.history_restored = True
    try:
        # A browser refresh creates a new Streamlit session, so the pointer
        # into the store has to be re-established. Resume the most recently
        # updated conversation so a refresh does not appear to lose the chat.
        # A first-time visitor with no history still gets the welcome screen.
        existing = st.session_state.conversations
        if existing:
            _open_conversation(existing[0]["id"])
    except Exception:
        # History is a convenience: never let it block the chat itself.
        st.session_state.restore_error = True

campusmate_chat()

