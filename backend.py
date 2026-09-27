import time

import streamlit as st
from google import genai
from google.genai import types

from knowledge_base import KNOWLEDGE_BASE

MODEL_NAME = "gemini-3.1-flash-lite"
REQUEST_TIMEOUT_MS = 30000

try:
    API_KEY = st.secrets["GEMINI_API_KEY"]
except Exception:
    st.error("❌ GEMINI_API_KEY is missing from Streamlit Secrets.")
    st.stop()

try:
    client = genai.Client(
        api_key=API_KEY,
        http_options=types.HttpOptions(timeout=REQUEST_TIMEOUT_MS),
    )
except Exception as e:
    st.error("❌ Could not initialize Gemini.")
    st.code(str(e))
    st.stop()


MAX_RECENT_MESSAGES = 10


def _build_conversation(messages):
    """
    Build Gemini conversation context while keeping the current
    CampusMate behavior and avoiding unnecessarily large requests.
    """

    recent_messages = messages[-MAX_RECENT_MESSAGES:]

    # Make sure the conversation starts with a user message.
    # This prevents an orphaned assistant message from becoming
    # the beginning of Gemini's context after older messages
    # have been trimmed.
    while recent_messages and recent_messages[0]["role"] != "user":
        recent_messages = recent_messages[1:]

    conversation = []

    for message in recent_messages:
        role = message["role"]

        if role == "assistant":
            role = "model"

        conversation.append(
            types.Content(
                role=role,
                parts=[types.Part(text=message["content"])],
            )
        )

    return conversation


def stream_gemini_response(messages, file_context=None):
    """Yield Gemini response text as it is generated."""
    conversation = _build_conversation(messages)
    last_error = None

    system_instruction = KNOWLEDGE_BASE

    if file_context:
        system_instruction += (
            "\n\n# TEMPORARY UPLOADED FILE CONTEXT\n"
            "The user uploaded a file for this conversation. "
            "Use the file content when it is relevant to the user's "
            "question. Do not assume information that is not present "
            "in the file. Keep your normal CampusMate personality, "
            "teaching style, and behavior.\n\n"
            "FILE CONTENT:\n"
            f"{file_context}"
        )

    for attempt in range(3):
        yielded_text = False

        try:
            response_stream = client.models.generate_content_stream(
                model=MODEL_NAME,
                contents=conversation,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    max_output_tokens=1200,
                ),
            )

            for chunk in response_stream:
                text = getattr(chunk, "text", None)

                if text:
                    yielded_text = True
                    yield text

            if not yielded_text:
                yield (
                    "I couldn't generate a response for that. "
                    "Try asking the question another way."
                )

            return

        except Exception as e:
            last_error = e
            error_text = str(e)

            if yielded_text:
                yield (
                    "\n\n⚠️ **Gemini connection interrupted.** "
                    "Please try again."
                )
                return

            if "503" in error_text or "UNAVAILABLE" in error_text:
                time.sleep(2 ** attempt)
                continue

            yield (
                "⚠️ **Gemini error:**\n\n"
                f"```text\n{error_text}\n```"
            )
            return

    yield (
        "⚠️ Gemini is temporarily unavailable right now.\n\n"
        "I tried multiple times, but the Gemini service is currently busy "
        "or timed out.\n\n"
        "Technical error:\n"
        f"```text\n{str(last_error)}\n```"
    )


def get_gemini_response(user_question):
    """Compatibility wrapper for non-streaming callers."""
    messages = list(st.session_state.messages[-6:])
    messages.append(
        {
            "role": "user",
            "content": user_question,
        }
    )

    return "".join(stream_gemini_response(messages))
