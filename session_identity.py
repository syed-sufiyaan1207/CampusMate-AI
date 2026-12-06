"""Bind a browser session to exactly one authenticated Google identity.

Streamlit normally creates a new session on ``st.logout()``, but session state
can still be reused across an account switch (for example when a session
survives a soft reload or a cookie is replaced). Binding the session to the
authenticated subject makes stale transcripts and memories impossible to carry
into another identity: the first run for a new owner clears user-scoped state
before any store read happens.
"""

SESSION_OWNER_KEY = "session_owner_id"


def bind_session_owner(session_state, owner_id: str) -> None:
    """Make ``session_state`` belong to ``owner_id``, clearing stale state.

    ``session_state`` is any mutable mapping (Streamlit's proxy or a plain
    dict in tests). When the bound owner changes, every user-scoped key is
    removed first, so a previous identity's messages, conversation pointer,
    stream buffers, quiz ids, voice token, and reconciliation flags cannot be
    observed by the new identity.
    """

    if not owner_id:
        raise ValueError("owner_id is required")

    if session_state.get(SESSION_OWNER_KEY) != owner_id:
        session_state.clear()
        session_state[SESSION_OWNER_KEY] = owner_id

    session_state["owner_id"] = owner_id
