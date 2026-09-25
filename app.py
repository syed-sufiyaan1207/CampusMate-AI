```python
import streamlit as st
from openai import OpenAI

# ---------------------------------------------------------
# PAGE CONFIG
# ---------------------------------------------------------

st.set_page_config(
    page_title="CampusMate AI",
    page_icon="🎓",
    layout="centered"
)

st.title("🎓 CampusMate AI")
st.caption("Your College Assistant & Study Buddy")
st.write("**Built by Syed Sufiyaan** • Diploma in Computer Science")

# ---------------------------------------------------------
# OPENAI SETUP
# ---------------------------------------------------------

try:
    api_key = st.secrets["OPENAI_API_KEY"]

    if not api_key:
        raise ValueError("OPENAI_API_KEY is empty.")

    client = OpenAI(api_key=api_key)
    AI_ENABLED = True

except Exception:
    client = None
    AI_ENABLED = False


# ---------------------------------------------------------
# KNOWLEDGE BASE
# ---------------------------------------------------------

KNOWLEDGE_BASE = """
You are CampusMate AI, a helpful college assistant and study buddy.

Your developer/student is Syed Sufiyaan.

========================
STUDENT PROFILE
========================

Name:
Syed Sufiyaan

Education:
- Diploma in Computer Science
- College: M.S. Ramaiah
- Currently in 3rd year / final year of the diploma
- Expected graduation: 2027
- Reported CGPA: 8.43

Career interests:
- Artificial Intelligence
- Machine Learning
- AI/ML Engineering
- Python
- Software Development
- Building practical projects

========================
SKILLS AND TECHNOLOGIES
========================

Sufiyaan has studied, practiced, or worked with:

Programming:
- Python
- Java
- SQL

Web:
- HTML
- CSS
- JavaScript

AI / ML:
- Artificial Intelligence fundamentals
- Machine Learning fundamentals
- Deep Learning fundamentals

Databases:
- MySQL
- DBMS concepts

Computer Science:
- Data Structures
- Algorithms
- Operating Systems
- Linux / Ubuntu
- Software Engineering

Tools:
- Jupyter Notebook
- Google Colab
- PyCharm
- Visual Studio Code
- Streaml
```
