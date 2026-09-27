import streamlit as st
MAINTENANCE_MODE = True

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
