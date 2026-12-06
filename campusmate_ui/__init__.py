"""CampusMate AI React + Streamlit custom component."""

import streamlit as st

_COMPONENT = st.components.v2.component(
    "campusmate-ui.campusmate_ui",
    js="index-*.js",
    css="index-*.css",
    html='<div class="react-root"></div>',
)


def campusmate_ui(
    *,
    messages,
    profile_name="Sufi",
    college="M.S. Ramaiah",
    model_name="gemini-3.1-flash-lite",
    conversations=None,
    active_conversation_id=None,
    pending=False,
    voice_client_secret=None,
    voice_request_id=None,
    read_aloud_audio=None,
    read_aloud_request_id=None,
    key="campusmate-ui",
):
    """Render CampusMate React UI and expose one-shot actions as triggers."""
    return _COMPONENT(
        key=key,
        default={
            "theme": "dark",
            "uploaded_file": None,
        },
        data={
            "messages": messages,
            "profileName": profile_name,
            "college": college,
            "modelName": model_name,
            "conversations": conversations or [],
            "activeConversationId": active_conversation_id,
            "pending": bool(pending),
            "voiceClientSecret": voice_client_secret,
            "voiceRequestId": voice_request_id,
            "readAloudAudio": read_aloud_audio,
            "readAloudRequestId": read_aloud_request_id,
        },
        on_submitted_prompt_change=lambda: None,
        on_file_uploaded_change=lambda: None,
        on_uploaded_file_change=lambda: None,
        on_clear_requested_change=lambda: None,
        on_theme_change=lambda: None,
        on_new_conversation_change=lambda: None,
        on_open_conversation_change=lambda: None,
        on_delete_conversation_change=lambda: None,
        on_clear_all_conversations_change=lambda: None,
        on_persist_signal_change=lambda: None,
        on_quiz_context_change=lambda: None,
        on_voice_session_requested_change=lambda: None,
        on_voice_transcript_change=lambda: None,
        on_read_aloud_requested_change=lambda: None,
    )
