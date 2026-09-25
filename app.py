import streamlit as st
from openai import OpenAI

st.title("CampusMate AI - API Test")

try:
    api_key = st.secrets["OPENAI_API_KEY"]

    st.write("Secret found ✅")
    st.write("Key starts with:", api_key[:8] + "...")
    st.write("Key ends with:", "..." + api_key[-4:])
    st.write("Key length:", len(api_key))

    client = OpenAI(api_key=api_key)

    # This tests authentication WITHOUT using a model
    models = client.models.list()

    st.success("🎉 API KEY IS WORKING!")

    st.write("OpenAI API authentication succeeded.")

except Exception as e:

    st.error("❌ API KEY TEST FAILED")

    st.code(str(e))
