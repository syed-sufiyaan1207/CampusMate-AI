import random
import time

import streamlit as st
from google import genai
from google.genai import types

from knowledge_base import KNOWLEDGE_BASE

# Benchmarked against the live model list on 2026-12-06. The flash-lite
# family returned the first streamed token in ~0.5-1.0s; the full flash models
# timed out for this project. ``flash-lite-latest`` tracks the newest supported
# low-latency model, with the pinned 3.5 and 2.5 releases as fallbacks.
MODEL_NAMES = [
    "gemini-flash-lite-latest",
    "gemini-3.5-flash-lite",
    "gemini-2.5-flash-lite",
]
REQUEST_TIMEOUT_MS = 30000

try:
    API_KEY = st.secrets["GEMINI_API_KEY"]
except Exception:
    st.error("âŒ GEMINI_API_KEY is missing from Streamlit Secrets.")
    st.stop()

try:
    client = genai.Client(
        api_key=API_KEY,
        http_options=types.HttpOptions(timeout=REQUEST_TIMEOUT_MS),
    )
except Exception as e:
    st.error("âŒ Could not initialize Gemini.")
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


def stream_gemini_response(messages, file_context=None, uploaded_file=None):
    conversation = _build_conversation(messages)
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

    last_error = None

    for model_name in MODEL_NAMES:
        for attempt in range(2):
            yielded_text = False

            try:
                model_contents = list(conversation)

                if uploaded_file and uploaded_file.get("data"):
                    import base64

                    raw_data = uploaded_file["data"]

                    if "," in raw_data:
                        _, raw_data = raw_data.split(",", 1)

                    file_bytes = base64.b64decode(raw_data)

                    user_text = uploaded_file.get("text", "").strip()

                    if not user_text:
                        user_text = (
                            "Analyze the uploaded document or image and "
                            "explain its main contents clearly."
                        )

                    model_contents.append(
                        types.Content(
                            role="user",
                            parts=[
                                types.Part.from_bytes(
                                    data=file_bytes,
                                    mime_type=uploaded_file.get(
                                        "type",
                                        "application/pdf",
                                    ),
                                ),
                                types.Part(text=user_text),
                            ],
                        )
                    )

                response_stream = client.models.generate_content_stream(
                    model=model_name,
                    contents=model_contents,
                    config=types.GenerateContentConfig(
                        system_instruction=system_instruction,
                        max_output_tokens=1200,
                    ),
                )

                for chunk in response_stream:
                    chunk_text = getattr(chunk, "text", None)

                    if chunk_text:
                        yielded_text = True
                        yield chunk_text

                return

            except Exception as e:
                last_error = e
                error_code = getattr(e, "code", None)
                error_text = str(e).lower()

                transient_error = (
                    error_code in {408, 429, 500, 502, 503, 504}
                    or any(
                        code in error_text
                        for code in ("408", "429", "500", "502", "503", "504")
                    )
                )
                model_unavailable = (
                    error_code in {400, 403, 404}
                    or any(
                        token in error_text
                        for token in (
                            "not found",
                            "not supported",
                            "unsupported",
                            "invalid model",
                            "permission",
                            "permission_denied",
                            "api key",
                            "apikey",
                        )
                    )
                )

                if yielded_text:
                    yield (
                        "\n\n[Connection interrupted. "
                        "Please try again.]"
                    )
                    return

                # If this model is unavailable/misconfigured, try the next one.
                if model_unavailable:
                    break

                if not transient_error:
                    yield (
                        "Sorry, I couldn't process that request right now. "
                        "Please try again."
                    )
                    return

                delay = 1.0 if attempt == 0 else 2.0
                jitter = random.uniform(0.0, 0.5)
                time.sleep(delay + jitter)

        # If this model was temporarily unavailable, try the next model.

    error_code = getattr(last_error, "code", None)

    if error_code in {408, 429, 500, 502, 503, 504}:
        yield (
            "CampusMate couldn't reach the AI service after trying "
            "multiple available models. Please try again in a moment."
        )
    else:
        yield (
            "Sorry, I couldn't process that request right now. "
            "Please try again."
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
