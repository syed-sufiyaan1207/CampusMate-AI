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
    key="campusmate-ui",
):
    """Render CampusMate React UI and expose one-shot actions as triggers.

    Python stays the source of truth. ``messages`` is always the *active*
    conversation's transcript, so the existing data contract is unchanged; the
    sidebar receives conversation *metadata* only and never the full history.

    ``pending`` is an explicit busy flag. The frontend must not infer "the model
    is thinking" from the last message's role, because a restored conversation
    can legitimately end with a user message.

    ``default`` must list *state* keys only, never trigger names. Streamlit
    merges the component result as ``{**trigger_vals, **state_vals}``, so a
    default entry shadows the matching trigger and the action is dropped before
    it ever reaches Python. Only ``theme`` and ``uploaded_file`` are written via
    ``setStateValue``; everything else is a one-shot trigger and is read
    straight from the result.
    """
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
        },
        on_submitted_prompt_change=lambda: None,
        on_file_uploaded_change=lambda: None,
        on_uploaded_file_change=lambda: None,
        on_clear_requested_change=lambda: None,
        on_theme_change=lambda: None,
        on_new_conversation_change=lambda: None,
        on_open_conversation_change=lambda: None,
        on_delete_conversation_change=lambda: None,
        on_persist_signal_change=lambda: None,
        on_quiz_context_change=lambda: None,
    )
