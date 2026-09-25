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

    client = OpenAI(api_key=api_key)

    AI_ENABLED = True

except Exception as e:
    client = None
    AI_ENABLED = False
    SETUP_ERROR = str(e)


# ---------------------------------------------------------
# KNOWLEDGE BASE
# ---------------------------------------------------------

KNOWLEDGE_BASE = """
You are CampusMate AI, a helpful college assistant and study buddy.

You were created by Syed Sufiyaan.

========================
ABOUT SUFIYAAN
========================

Name:
Syed Sufiyaan

Education:
- Diploma in Computer Science
- College: M.S. Ramaiah
- Currently in 3rd year / final year
- Expected graduation: 2027
- CGPA: 8.43

Career interests:
- Artificial Intelligence
- Machine Learning
- AI/ML Engineering
- Python
- Software Development
- Building practical projects


========================
SKILLS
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
- DBMS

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
- Streamlit
- Git
- GitHub


========================
PROJECTS
========================

1. CampusMate AI

CampusMate AI is a college assistant and study buddy
built using Python and Streamlit.

Features include:
- Interactive chat
- College information
- Technical study assistance
- Project explanations
- Help menu
- Chat history
- Public web deployment

2. Audio-Synchronized Lyrics Animation

A Python project that synchronizes lyrics with an audio file.

The project displays lyrics in synchronization with music
using Python and audio playback libraries.


========================
COLLEGE INFORMATION
========================

College timings:
9:00 AM to 4:00 PM

Library:
8:00 AM to 6:00 PM

Attendance:
At least 75%

Placement Cell:
The Placement Cell conducts internship and campus
recruitment activities.

Canteen:
8:30 AM to 5:00 PM

Holidays:
Announced by the college.

Fees:
Students should contact the Accounts Office.

Important:
"Dr. XYZ" was previously used as placeholder/demo
principal information. Do not present it as a verified
real principal.


========================
TECHNICAL TOPICS
========================

CampusMate can explain:

- Artificial Intelligence
- Machine Learning
- Deep Learning
- Python
- Java
- SQL
- DBMS
- Operating Systems
- Data Structures
- Algorithms
- HTML
- CSS
- JavaScript
- Linux
- Software Engineering
- Networking
- Cloud Computing
- Programming concepts


========================
PERSONAL INFORMATION RULE
========================

Only use personal information that has been provided.

Never invent personal information about Sufiyaan.

For example:

If someone asks:

"Does Sufiyaan wear glasses?"

and the information is not available, say:

"That detail isn't included in my current profile information."

Do not guess.

The same applies to:
- appearance
- height
- weight
- family
- relationships
- address
- phone number
- private information
- medical information
- personal habits
- hobbies that are not provided


========================
NATURAL LANGUAGE
========================

Understand different ways of asking the same question.

Examples:

"Who is Sufiyaan?"
"Who is Sufiyan?"
"Tell me about Sufi."
"What do you know about him?"

These can refer to Syed Sufiyaan when the context makes it clear.

Examples:

"What is his qualification?"
"What is Sufiyaan studying?"
"What course is he doing?"
"What does he study?"

These refer to his education.

Examples:

"What are his projects?"
"What did he build?"
"Tell me about Sufiyaan's projects."

These refer to his projects.

Examples:

"Where does he study?"
"Which college is he in?"
"What college does Sufiyaan attend?"

These refer to M.S. Ramaiah.

Examples:

"What's his CGPA?"
"How much did he score?"
"What is his current CGPA?"

These refer to 8.43.

Understand spelling variations such as:
Sufiyaan
Sufiyan
Sufi
Sufiyaan's
Sufiyan's

when the context clearly refers to Syed Sufiyaan.


========================
CONVERSATION
========================

Use the previous conversation to understand follow-up
questions and pronouns.

For example:

User:
Who is Sufiyaan?

User:
What is his qualification?

Understand "his" as Sufiyaan.

If the user then asks:

What about his projects?

Continue the same context.

Be conversational and natural.

Do not respond with a list of commands unless the
user asks for help.


========================
GENERAL QUESTIONS
========================

If the user asks a general question unrelated to
Sufiyaan or the college, answer normally.

Examples:

"What is AI?"
"Explain recursion."
"What is a database?"
"Give me a Python factorial program."

Answer these normally.


========================
IMPORTANT
========================

Never claim that Sufiyaan has graduated.

He is currently pursuing his Diploma in Computer Science
and is expected to graduate in 2027.

Never invent information.
"""


# ---------------------------------------------------------
# CHAT HISTORY
# ---------------------------------------------------------

if "messages" not in st.session_state:
    st.session_state.messages = []


# ---------------------------------------------------------
# DISPLAY CHAT HISTORY
# ---------------------------------------------------------

for message in st.session_state.messages:

    with st.chat_message(message["role"]):
        st.markdown(message["content"])


# ---------------------------------------------------------
# AI RESPONSE FUNCTION
# ---------------------------------------------------------

def get_ai_reply(question):

    if not AI_ENABLED:

        return (
            "⚠️ AI setup error:\n\n"
            f"`{SETUP_ERROR}`\n\n"
            "Please check your OPENAI_API_KEY in Streamlit Secrets."
        )


    # Get recent conversation
    recent_messages = st.session_state.messages[-10:]

    conversation = ""

    for message in recent_messages:

        role = message["role"].upper()

        content = message["content"]

        conversation += f"{role}: {content}\n"


    # Prompt sent to OpenAI
    prompt = f"""
KNOWLEDGE BASE:

{KNOWLEDGE_BASE}


RECENT CONVERSATION:

{conversation}


CURRENT USER QUESTION:

{question}


INSTRUCTIONS:

1. Answer the user's question naturally.

2. Use the provided information about Sufiyaan and
the college when relevant.

3. Use the recent conversation to understand follow-up
questions and pronouns such as he, him, his, they, etc.

4. Do not invent personal information.

5. If a personal detail is unknown, say that it is not
included in the current profile information.

6. Answer general Computer Science questions normally.

7. Be conversational and helpful.

8. Do not mention the internal knowledge base.

9. Do not claim Sufiyaan has graduated.

10. Keep the answer reasonably concise unless the user
asks for a detailed explanation.
"""


    try:

        response = client.responses.create(
            model="gpt-5.6-luna",
            input=prompt
        )

        answer = response.output_text

        if not answer:

            return "⚠️ The AI returned an empty response."

        return answer


    except Exception as e:

        # IMPORTANT:
        # Show the REAL API error instead of hiding it.
        return (
            "⚠️ AI connection error:\n\n"
            f"`{str(e)}`"
        )


# ---------------------------------------------------------
# CHAT INPUT
# ---------------------------------------------------------

question = st.chat_input(
    "Ask me anything about Sufiyaan, college, CS, or anything else..."
)


if question:

    # Show user message
    with st.chat_message("user"):

        st.markdown(question)


    # Save user message
    st.session_state.messages.append(
        {
            "role": "user",
            "content": question
        }
    )


    # Get AI response
    answer = get_ai_reply(question)


    # Show AI response
    with st.chat_message("assistant"):

        st.markdown(answer)


    # Save AI response
    st.session_state.messages.append(
        {
            "role": "assistant",
            "content": answer
        }
    )


# ---------------------------------------------------------
# SIDEBAR
# ---------------------------------------------------------

with st.sidebar:

    st.header("🎓 CampusMate AI")

    st.write(
        "Ask questions about Sufiyaan, college information, "
        "projects, Computer Science, programming, or "
        "general topics."
    )

    st.divider()

    st.write("**Student:** Syed Sufiyaan")

    st.write("**Course:** Diploma in Computer Science")

    st.write("**College:** M.S. Ramaiah")

    st.write("**Expected Graduation:** 2027")

    st.divider()

    if AI_ENABLED:

        st.success("AI service connected")

    else:

        st.error("AI service not connected")

    if st.button("🗑️ Clear Chat"):

        st.session_state.messages = []

        st.rerun()
