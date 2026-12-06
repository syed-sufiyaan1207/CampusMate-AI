import streamlit as st

from session_identity import bind_session_owner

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
# GOOGLE AUTHENTICATION
# =========================

if not st.user.is_logged_in:
    st.title("CampusMate AI")
    st.write("Sign in with Google to access your personal CampusMate.")

    if st.button("Continue with Google", type="primary"):
        st.login()

    st.stop()

# Identity is Google's immutable `sub` claim. Email/name are profile data only
# and may change; `sub` never does, so it is the only safe ownership key.
user_sub = str(getattr(st.user, "sub", "") or "").strip()
user_email = str(getattr(st.user, "email", "") or "").strip().lower()
user_name = str(getattr(st.user, "name", "") or "").strip()

if not user_sub:
    st.error(
        "Unable to identify your Google account (missing subject claim). "
        "Please sign out and sign in again."
    )
    st.stop()

# OIDC `email_verified` is normally a bool, but some providers serialize it as
# a string. Treat only an explicit truthy value as verified so a literal
# "false" can never authorize a legacy-history claim.
_email_verified_claim = getattr(st.user, "email_verified", False)
if isinstance(_email_verified_claim, str):
    _email_verified = _email_verified_claim.strip().lower() in {
        "true",
        "1",
        "yes",
    }
else:
    _email_verified = bool(_email_verified_claim)

# Per-user isolation scope. Never fall back to a shared/server-wide identity.
# Switching accounts in a reused session clears every user-scoped key first, so
# a previous identity's transcript, pointer, stream, quiz, or voice state can
# never be read by the new one.
bind_session_owner(st.session_state, f"google:{user_sub}")
st.session_state.user_email = user_email
st.session_state.email_verified = _email_verified
st.session_state.user_name = (
    user_name or user_email.split("@")[0] or "CampusMate user"
)
# =========================
# NORMAL CAMPUSMATE APP
# =========================

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from queue import Empty, Queue
from io import BytesIO
import base64
import json
import os
import time
import uuid
import urllib.error
import urllib.request

import conversation_store
import memory_store
from backend import MODEL_NAMES, client, stream_gemini_response, correct_voice_transcript
from memory_store import add_memory
from memory_commands import detect_memory_command, execute_memory_command

try:
    from pypdf import PdfReader
except ImportError:
    PdfReader = None
from campusmate_ui import campusmate_ui


def _gemini_api_key() -> str:
    return str(
        st.secrets.get("GEMINI_API_KEY", "")
        or os.environ.get("GEMINI_API_KEY", "")
    ).strip()


def _generate_read_aloud_audio(text: str) -> str | None:
    """Generate natural-sounding speech audio for Read Aloud.

    Uses Gemini TTS via the existing GEMINI_API_KEY (no new vendor). Returns a
    base64-encoded WAV string, or None on failure. The caller should fall back
    to browser TTS when None is returned.

    Note: this uses the Gemini API (same key/billing as chat). Audio generation
    is billed as Gemini API usage by Google; no separate TTS product/key needed.
    """
    api_key = _gemini_api_key()
    clean = (text or "").strip()
    if not api_key or not clean:
        return None

    # Keep requests bounded; Read Aloud is for a single message.
    clean = clean[:4000]
    payload = json.dumps({
        "contents": [{"parts": [{"text": clean}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {"voiceName": "Kore"}
                }
            },
        },
        "model": "models/gemini-2.5-flash-preview-tts",
    }).encode("utf-8")

    request = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent",
        data=payload,
        method="POST",
        headers={
            "x-goog-api-key": api_key,
            "Content-Type": "application/json",
        },
    )

    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            body = json.loads(response.read().decode("utf-8"))
    except Exception:
        return None

    try:
        parts = (((body.get("candidates") or [{}])[0].get("content") or {}).get("parts") or [])
        for part in parts:
            inline = part.get("inlineData") or {}
            data = inline.get("data")
            mime = str(inline.get("mimeType") or "")
            if not data:
                continue
            pcm = base64.b64decode(data)
            # Gemini TTS returns raw PCM (audio/L16;rate=24000). Wrap as WAV.
            if "rate=" in mime:
                try:
                    rate = int(mime.split("rate=")[-1].split(";")[0])
                except Exception:
                    rate = 24000
            else:
                rate = 24000
            import io, wave
            buf = io.BytesIO()
            with wave.open(buf, "wb") as wf:
                wf.setnchannels(1)
                wf.setsampwidth(2)
                wf.setframerate(rate)
                wf.writeframes(pcm)
            return base64.b64encode(buf.getvalue()).decode("ascii")
    except Exception:
        return None
    return None


def _create_realtime_client_secret() -> str | None:
    """Mint a short-lived Gemini Live ephemeral token.

    The long-lived Gemini API key stays on the Streamlit server. The browser
    receives only a single-use token that expires quickly, then connects
    directly to Gemini Live over WebSocket for low-latency audio.
    """
    api_key = str(
        st.secrets.get("GEMINI_API_KEY", "")
        or os.environ.get("GEMINI_API_KEY", "")
    ).strip()
    if not api_key:
        return None

    now = datetime.now(timezone.utc)
    payload = json.dumps({
        "uses": 1,
        "expireTime": (now + timedelta(minutes=30)).isoformat().replace("+00:00", "Z"),
        "newSessionExpireTime": (now + timedelta(minutes=1)).isoformat().replace("+00:00", "Z"),
        # REST field name for the locked Live configuration. The Python and JS
        # SDKs call this `live_connect_constraints`, but the wire format is
        # `bidiGenerateContentSetup`; sending the SDK spelling here is rejected
        # with "Unknown name liveConnectConstraints".
        "bidiGenerateContentSetup": {
            "model": "models/gemini-3.8-live",
            "sessionResumption": {},
            "generationConfig": {
                "responseModalities": ["AUDIO"],
            },
        },
    }).encode("utf-8")

    request = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1beta/auth_tokens",
        data=payload,
        method="POST",
        headers={
            "x-goog-api-key": api_key,
            "Content-Type": "application/json",
        },
    )

    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            body = json.loads(response.read().decode("utf-8"))
        return str(body.get("name") or "").strip() or None
    except urllib.error.HTTPError as exc:
        try:
            detail = exc.read().decode("utf-8", errors="replace")
        except Exception:
            detail = str(exc)
        st.session_state.voice_client_secret_error = f"Gemini token request failed ({exc.code}): {detail}"
        return None
    except (urllib.error.URLError, TimeoutError, ValueError) as exc:
        st.session_state.voice_client_secret_error = f"Gemini token request failed: {exc}"
        return None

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
    memory_owner_id=None,
    memory_question=None,
    request_id=None,
):
    t0 = time.perf_counter()
    rid = request_id or "no-request-id"
    print(f"[campusmate-timing] event=request_received request_id={rid}")
    try:
        # Build memory context in the background thread so it doesn't delay
        # starting the stream request on the main Streamlit thread.
        if memory_owner_id and memory_question and not uploaded_file:
            t_mem = time.perf_counter()
            print(f"[campusmate-timing] event=memory_retrieval_start request_id={rid}")
            try:
                from memory_retriever import build_memory_context
                memory_context = build_memory_context(
                    owner_id=memory_owner_id,
                    user_message=memory_question,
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
                print(f"[campusmate-timing] event=memory_retrieval_done request_id={rid} ms={round((time.perf_counter()-t_mem)*1000)} ctx={'yes' if memory_context else 'no'}")
            except Exception as e:
                print(f"[campusmate-timing] event=memory_retrieval_error request_id={rid} ms={round((time.perf_counter()-t_mem)*1000)} err={type(e).__name__}")

        t_gem = time.perf_counter()
        first_chunk = True
        for chunk in stream_gemini_response(
            messages_snapshot,
            file_context=file_context,
            uploaded_file=uploaded_file,
            request_id=rid,
        ):
            if first_chunk:
                print(f"[campusmate-timing] event=first_chunk_ui_queue request_id={rid} ms={round((time.perf_counter()-t_gem)*1000)}")
                first_chunk = False
            output_queue.put(("chunk", chunk))
        print(f"[campusmate-timing] event=gemini_stream_done request_id={rid} gemini_ms={round((time.perf_counter()-t_gem)*1000)} total_ms={round((time.perf_counter()-t0)*1000)}")
    except Exception as e:
        print(f"[campusmate-timing] event=gemini_stream_error request_id={rid} ms={round((time.perf_counter()-t0)*1000)} err={type(e).__name__}")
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

# Identity is established by the Google auth gate above and stored in
# st.session_state.owner_id. There is deliberately no installation-wide
# fallback: an unauthenticated request must never resolve to a shared scope.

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

if "voice_client_secret" not in st.session_state:
    st.session_state.voice_client_secret = None

if "voice_request_id" not in st.session_state:
    st.session_state.voice_request_id = None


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


def _reconcile_legacy_history() -> None:
    """One-time, exact-match-only re-homing of pre-``sub`` history.

    A signed-in Google user may claim rows stored under the older
    ``google:<email>`` owner *only* when the verified email matches exactly.
    Every other legacy (shared/default) scope is quarantined so it can never
    surface in anyone's history. Ambiguous history is never merged into the
    signed-in account, and nothing is deleted.
    """

    if st.session_state.get("legacy_reconciled"):
        return

    st.session_state.legacy_reconciled = True

    owner = _owner()
    email = st.session_state.get("user_email") or None

    if not st.session_state.get("email_verified"):
        email = None

    try:
        conversation_store.reconcile_legacy(owner, email)
        memory_store.reconcile_legacy(owner, email)
    except Exception:
        # History reconciliation must never block chat.
        pass


def _refresh_conversations() -> None:
    """Reload sidebar metadata from the store.

    Display limits and retention are deliberately separate. The sidebar only
    renders a recent slice, but nothing is deleted here: an earlier version
    pruned to ``DEFAULT_KEEP`` on every refresh, which could permanently drop
    legacy history beyond the cap. Retention is now an explicit maintenance
    operation (``conversation_store.prune_conversations``) and is never called
    from a render path.
    """

    owner = _owner()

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


def _delete_all_conversations() -> int:
    """Delete every conversation for the signed-in owner.

    Long-term memories are stored in a different table and are intentionally
    untouched. The active transcript and stream state are reset so the UI opens
    a clean chat immediately.
    """

    if _is_streaming():
        return 0

    removed = conversation_store.delete_all_conversations(_owner())

    st.session_state.messages = []
    st.session_state.active_conversation_id = None
    st.session_state.quiz_internal_ids = set()
    _reset_stream_state()
    _refresh_conversations()

    return removed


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


@st.fragment(run_every=0.1, key="campusmate_chat")
def campusmate_chat():

    result = campusmate_ui(
        messages=st.session_state.messages,
        profile_name=st.session_state.get("user_name") or "CampusMate user",
        college=st.secrets.get("PROFILE_COLLEGE", ""),
        model_name=MODEL_NAMES[0],
        conversations=st.session_state.conversations,
        active_conversation_id=st.session_state.active_conversation_id,
        pending=st.session_state.pending,
        voice_client_secret=st.session_state.voice_client_secret,
        voice_request_id=st.session_state.voice_request_id,
        read_aloud_audio=st.session_state.get("read_aloud_audio"),
        read_aloud_request_id=st.session_state.get("read_aloud_request_id"),
    )

    def trigger(name):
        return getattr(result, name, None) if result else None

    submitted = trigger("submitted_prompt")
    voice_requested = trigger("voice_session_requested")

    if voice_requested:
        request_id = (voice_requested or {}).get("id")
        st.session_state.voice_client_secret_error = None
        secret = _create_realtime_client_secret()
        st.session_state.voice_client_secret = secret
        st.session_state.voice_request_id = request_id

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

    voice_transcript = trigger("voice_transcript")
    if voice_transcript:
        vt_text = (voice_transcript.get("text") or "").strip()
        vt_role = voice_transcript.get("role")
        vt_id = voice_transcript.get("id")
        last_vt = st.session_state.get("last_voice_transcript_id")
        if vt_text and vt_role in ("user", "assistant") and vt_id and vt_id != last_vt:
            st.session_state.last_voice_transcript_id = vt_id
            _ensure_active_conversation()
            st.session_state.messages.append(_new_message(vt_role, vt_text))
            _persist_active_conversation()

    read_aloud_requested = trigger("read_aloud_requested")
    if read_aloud_requested:
        ra_id = (read_aloud_requested or {}).get("id")
        ra_text = (read_aloud_requested or {}).get("text") or ""
        if ra_id and ra_id != st.session_state.get("read_aloud_request_id"):
            st.session_state.read_aloud_audio = _generate_read_aloud_audio(ra_text)
            st.session_state.read_aloud_request_id = ra_id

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
    clear_all_requested = trigger("clear_all_conversations")
    sign_out_requested = trigger("sign_out_requested")

    if sign_out_requested:
        # Match the explicit sign-out button: clear state before provider redirect.
        st.session_state.clear()
        st.logout()

    lifecycle_blocked = _is_streaming()
    quiz_live = any(
        (payload or {}).get("quizActive")
        for payload in (
            new_requested,
            open_requested,
            delete_requested,
            clear_all_requested,
        )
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

        # "Delete all" removes every conversation for this owner only. It is
        # confirmed in the UI and never touches long-term memories.
        if clear_all_requested:
            _delete_all_conversations()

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

            # Voice dictation: lightly correct grammar AFTER manual submit.
            # Never changes typed messages; fail-open to original on any issue.
            if question and not submitted_file and submitted.get("voice_dictated") is True:
                try:
                    question = correct_voice_transcript(question) or question
                except Exception:
                    pass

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

            # Memory retrieval runs inside the background stream thread to avoid
            # adding retrieval latency before the Gemini request starts.
            memory_owner_id = _owner() if (question and not submitted_file) else None
            memory_question = question if (question and not submitted_file) else None

            output_queue = Queue()
            st.session_state.stream_queue = output_queue

            get_executor().submit(
                run_gemini_stream,
                messages_snapshot,
                output_queue,
                file_context,
                submitted_file,
                memory_owner_id,
                memory_question,
                request_id,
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
_reconcile_legacy_history()
_refresh_conversations()

# A new browser/device session always starts on a fresh, empty active chat.
# The account's history is still listed in the sidebar and opens on demand;
# nothing is auto-opened, so another session's chat can never appear to leak
# into this one.

campusmate_chat()

with st.sidebar:
    st.caption(st.session_state.get("user_email", ""))
    if st.button("Sign out", key="campusmate_sign_out"):
        # Drop user-scoped state before leaving, so a blocked or slow provider
        # logout can never leave the transcript visible to the next account.
        st.session_state.clear()
        st.logout()

