import streamlit as st

from backend import get_gemini_response
from campusmate_ui import campusmate_ui

st.set_page_config(
    page_title="CampusMate AI",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Hide Streamlit chrome because the React component owns the application UI.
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

if clear_requested:
    st.session_state.messages = []
    st.rerun()

if submitted and submitted.get("text"):
    request_id = submitted.get("id")
    last_processed = st.session_state.get("last_processed_request_id")

    if request_id != last_processed:
        question = submitted["text"]
        st.session_state.last_processed_request_id = request_id
        st.session_state.messages.append({"role": "user", "content": question})

        answer = get_gemini_response(question)
        st.session_state.messages.append({"role": "assistant", "content": answer})
        st.rerun()
