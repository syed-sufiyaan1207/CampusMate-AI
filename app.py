import streamlit as st

MAINTENANCE_MODE = False

if MAINTENANCE_MODE:
    st.set_page_config(
        page_title="CampusMate AI — Maintenance",
        page_icon="🎓",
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

    st.markdown("🎓", unsafe_allow_html=True)

    st.markdown(
        '<div class="maintenance-status">🟠 &nbsp; CAMPUSMATE · MAINTENANCE</div>',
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
            · Your college study buddy
        </div>
        """,
        unsafe_allow_html=True,
    )

    st.markdown("</div>", unsafe_allow_html=True)

    st.stop()


# =========================
# NORMAL CAMPUSMATE APP
# =========================

from backend import get_gemini_response
from campusmate_ui import campusmate_ui

st.set_page_config(
    page_title="CampusMate AI",
    page_icon="🎓",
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

if "messages" not in st.session_state:
    st.session_state.messages = []

result = campusmate_ui(
    messages=st.session_state.messages,
    profile_name="Sufi",
    college="M.S. Ramaiah",
    model_name="gemini-3.1-flash-lite",
)

submitted = getattr(result, "submitted_prompt", None) if result else None
clear_requested = getattr(result, "clear_requested", None) if result else None

if clear_requested:
    st.session_state.messages = []
    st.session_state.pop("last_processed_request_id", None)
    st.rerun()

if submitted and submitted.get("text"):
    request_id = submitted.get("id")
    last_processed = st.session_state.get("last_processed_request_id")

    if request_id != last_processed:
        question = submitted["text"]
        st.session_state.last_processed_request_id = request_id

        st.session_state.messages.append(
            {
                "role": "user",
                "content": question,
            }
        )

        answer = get_gemini_response(question)

        st.session_state.messages.append(
            {
                "role": "assistant",
                "content": answer,
            }
        )

        st.rerun()
