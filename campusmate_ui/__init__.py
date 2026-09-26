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
    key="campusmate-ui",
):
    """Render the CampusMate React UI and return interaction state."""
    return _COMPONENT(
        key=key,
        default={
            "submitted_prompt": None,
            "clear_requested": None,
            "theme": "dark",
        },
        data={
            "messages": messages,
            "profileName": profile_name,
            "college": college,
            "modelName": model_name,
        },
        on_submitted_prompt_change=lambda: None,
        on_clear_requested_change=lambda: None,
        on_theme_change=lambda: None,
    )
