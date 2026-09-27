import streamlit as st
MAINTENANCE_MODE = True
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
                background:
                    radial-gradient(circle at 50% 35%,
                        rgba(124, 58, 237, 0.16),
                        transparent 32%),
                    #09090b;
            }

            .maintenance {
                min-height: 82vh;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                text-align: center;
                font-family: Inter, system-ui, sans-serif;
                padding: 24px;
            }

            .orb {
                width: 88px;
                height: 88px;
                border-radius: 28px;
                display: grid;
                place-items: center;
                font-size: 38px;
                margin-bottom: 28px;
                background: linear-gradient(135deg, #7c3aed, #2563eb);
                box-shadow:
                    0 0 45px rgba(124, 58, 237, 0.35),
                    0 0 90px rgba(37, 99, 235, 0.15);
                animation: float 3s ease-in-out infinite;
            }

            .status {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 7px 12px;
                border: 1px solid rgba(255,255,255,.10);
                border-radius: 999px;
                background: rgba(255,255,255,.04);
                color: #a1a1aa;
                font-size: 12px;
                letter-spacing: .08em;
                text-transform: uppercase;
                margin-bottom: 18px;
            }

            .status-dot {
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: #f59e0b;
                box-shadow: 0 0 12px rgba(245,158,11,.7);
            }

            h1 {
                color: #fafafa;
                font-size: clamp(32px, 5vw, 52px);
                margin: 0 0 14px;
                letter-spacing: -0.04em;
            }

            .subtitle {
                color: #a1a1aa;
                max-width: 560px;
                font-size: 16px;
                line-height: 1.7;
                margin: 0;
            }

            .brand {
                margin-top: 34px;
                color: #71717a;
                font-size: 13px;
            }

            .brand strong {
                color: #d4d4d8;
            }

            @keyframes float {
                0%, 100% {
                    transform: translateY(0);
                }
                50% {
                    transform: translateY(-8px);
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .orb {
                    animation: none;
                }
            }
        </style>

        <div class="maintenance">
            <div class="orb">🎓</div>

            <div class="status">
                <span class="status-dot"></span>
                CampusMate · Maintenance
            </div>

            <h1>We’re upgrading CampusMate.</h1>

            <p class="subtitle">
                CampusMate is currently under maintenance while we work on
                improvements behind the scenes. We’ll be back soon with a
                faster and better experience.
            </p>

            <div class="brand">
                <strong>CampusMate AI</strong> · Your college study buddy
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    st.stop()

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
        #MainMenu, footer, header { visibility: hidden; }
        [data-testid="stAppViewContainer"] { padding: 0; }
        [data-testid="stMainBlockContainer"] { padding: 0; max-width: none; }
        [data-testid="stVerticalBlock"] { gap: 0; }
        iframe { border: 0 !important; }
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

# These are trigger values: each event is processed once and then resets.
if clear_requested:
    st.session_state.messages = []
    st.session_state.pop("last_processed_request_id", None)
    st.rerun()

if submitted and submitted.get("text"):
    request_id = submitted.get("id")

    if request_id != st.session_state.get("last_processed_request_id"):
        question = submitted["text"]
        st.session_state.last_processed_request_id = request_id

        # Store the user message once. backend.py uses this history directly.
        st.session_state.messages.append(
            {"role": "user", "content": question}
        )

        answer = get_gemini_response(question)
        st.session_state.messages.append(
            {"role": "assistant", "content": answer}
        )

        st.rerun()
