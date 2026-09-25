import streamlit as st
from openai import OpenAI

st.title("CampusMate AI - Model Test")

try:
    api_key = st.secrets["OPENAI_API_KEY"]

    client = OpenAI(api_key=api_key)

    response = client.responses.create(
        model="gpt-5.6-luna",
        input="Say hello to Sufiyaan in one short sentence."
    )

    st.success("🎉 MODEL IS WORKING!")

    st.write(response.output_text)

except Exception as e:

    st.error("❌ MODEL TEST FAILED")

    st.code(str(e))
