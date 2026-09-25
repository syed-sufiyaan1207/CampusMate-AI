import streamlit as st
from google import genai

st.set_page_config(page_title="CampusMate AI Test")

st.title("CampusMate AI - Gemini Test")

try:
    api_key = st.secrets["GEMINI_API_KEY"]

    st.success("Gemini secret found ✅")

    client = genai.Client(api_key=api_key)

    st.write("Testing Gemini API...")

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite",
        contents="Reply with exactly: CampusMate AI is working!"
    )

    st.success("🎉 GEMINI IS WORKING!")

    st.write(response.text)

except Exception as e:

    st.error("❌ GEMINI TEST FAILED")

    st.code(str(e))
