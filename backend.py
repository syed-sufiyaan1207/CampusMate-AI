import time
import streamlit as st
from google import genai
from google.genai import types
from knowledge_base import KNOWLEDGE_BASE

MODEL_NAME = "gemini-3.1-flash-lite"

try:
    API_KEY = st.secrets["GEMINI_API_KEY"]
except Exception:
    st.error("❌ GEMINI_API_KEY is missing from Streamlit Secrets.")
    st.stop()

try:
    client = genai.Client(api_key=API_KEY)
except Exception as e:
    st.error("❌ Could not initialize Gemini.")
    st.code(str(e))
    st.stop()

def get_gemini_response(user_question):
    recent_messages = st.session_state.messages[-12:]
    conversation = []
    for message in recent_messages:
        role = message["role"]
        if role == "assistant":
            role = "model"
        conversation.append(types.Content(role=role, parts=[types.Part(text=message["content"]) ]))
    conversation.append(types.Content(role="user", parts=[types.Part(text=user_question)]))
    last_error = None
    for attempt in range(3):
        try:
            response = client.models.generate_content(
                model=MODEL_NAME,
                contents=conversation,
                config=types.GenerateContentConfig(
                    system_instruction=KNOWLEDGE_BASE,
                    max_output_tokens=1200
                )
            )
            if response.text:
                return response.text
            return "I couldn't generate a response for that. Try asking the question another way."
        except Exception as e:
            last_error = e
            error_text = str(e)
            if "503" in error_text or "UNAVAILABLE" in error_text:
                wait_time = 2 ** attempt
                time.sleep(wait_time)
                continue
            return "⚠️ **Gemini error:**\n\n" f"```text\n{error_text}\n```"
    return (
        "⚠️ Gemini is temporarily unavailable right now.\n\n"
        "I tried multiple times, but the Gemini service is currently busy.\n\n"
        "Technical error:\n"
        f"```text\n{str(last_error)}\n```"
    )
