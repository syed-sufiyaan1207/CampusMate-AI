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

from backend import stream_gemini_response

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
    )

    submitted = getattr(result, "submitted_prompt", None) if result else None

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

    file_context = st.session_state.get(
        "uploaded_file_context"
    )

    clear_requested = (
        getattr(result, "clear_requested", None)
        if result
        else None
    )

    if clear_requested:
        st.session_state.messages = []
        st.session_state.stream_queue = None
        st.session_state.stream_buffer = ""
        st.session_state.stream_request_id = None
        st.session_state.last_processed_request_id = None
        return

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

            st.session_state.last_processed_request_id = request_id
            st.session_state.stream_request_id = request_id
            st.session_state.stream_buffer = ""

            st.session_state.messages.append(
                {
                    "role": "user",
                    "content": question,
                }
            )

            messages_snapshot = [
                dict(message)
                for message in st.session_state.messages
            ]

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

                if (
                    st.session_state.messages
                    and st.session_state.messages[-1]["role"]
                    == "assistant"
                ):
                    st.session_state.messages[-1]["content"] = (
                        st.session_state.stream_buffer
                    )
                else:
                    st.session_state.messages.append(
                        {
                            "role": "assistant",
                            "content": (
                                st.session_state.stream_buffer
                            ),
                        }
                    )

            elif event == "error":
                st.session_state.stream_buffer = (
                    "?? **Gemini error:**\n\n"
                    f"```text\n{value}\n```"
                )

                if (
                    st.session_state.messages
                    and st.session_state.messages[-1]["role"]
                    == "assistant"
                ):
                    st.session_state.messages[-1]["content"] = (
                        st.session_state.stream_buffer
                    )
                else:
                    st.session_state.messages.append(
                        {
                            "role": "assistant",
                            "content": (
                                st.session_state.stream_buffer
                            ),
                        }
                    )

            elif event == "done":
                finished = True

        if finished:
            st.session_state.stream_queue = None
            st.session_state.stream_request_id = None


campusmate_chat()
