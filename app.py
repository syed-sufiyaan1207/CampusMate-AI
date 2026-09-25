import streamlit as st
from openai import OpenAI


# =========================================================
# PAGE CONFIGURATION
# =========================================================

st.set_page_config(
    page_title="CampusMate AI",
    page_icon="🤖",
    layout="centered"
)

st.title("🤖 CampusMate AI")
st.subheader("🎓 College Assistant & 📚 Study Buddy")

st.markdown(
    "**Built by Syed Sufiyaan** • Diploma in Computer Science"
)


# =========================================================
# OPENAI CLIENT
# =========================================================

try:
    api_key = st.secrets["OPENAI_API_KEY"]
    client = OpenAI(api_key=api_key)
    AI_ENABLED = True

except Exception:
    client = None
    AI_ENABLED = False


# =========================================================
# CAMPUSMATE KNOWLEDGE BASE
# =========================================================

KNOWLEDGE_BASE = """
You are CampusMate AI, a college assistant and study buddy.

You were built by Syed Sufiyaan.

=========================================================
DEVELOPER PROFILE — SYED SUFIYAAN
=========================================================

Name:
Syed Sufiyaan

Current status:
Student

College:
M.S. Ramaiah

Course:
Diploma in Computer Science

Current year:
3rd Year / Final Year

Expected graduation:
2027

Field:
Computer Science

Reported CGPA:
8.43

Important qualification rule:
Sufiyaan is CURRENTLY pursuing his Diploma.
Do NOT describe him as a diploma graduate.
He is currently a student completing his diploma.

Career interests:
- Artificial Intelligence
- Machine Learning
- Python
- Software Development
- Practical technology projects
- AI/ML engineering direction

=========================================================
SUFIYAAN'S TECHNICAL SKILLS
=========================================================

Programming:
- Python
- Java
- SQL

Web:
- HTML
- CSS
- JavaScript
- Streamlit

AI / ML:
- Artificial Intelligence fundamentals
- Machine Learning fundamentals
- Deep Learning fundamentals
- Python-based Machine Learning projects
- Data analysis and visualization basics

Databases:
- MySQL
- SQL
- DBMS

Computer Science:
- Data Structures
- Algorithms
- Operating Systems
- Linux / Ubuntu
- Software Engineering

Tools:
- PyCharm
- Visual Studio Code
- Jupyter Notebook
- Google Colab
- Git
- GitHub

Sufiyaan has worked with these technologies through
coursework, practical exercises and personal projects.
Do not claim that he is an expert in every technology.
Describe them as technologies or areas he has worked with,
studied or practiced.

=========================================================
SUFIYAAN'S PROJECTS
=========================================================

PROJECT 1:
CampusMate AI

Description:
CampusMate AI is a Python and Streamlit-based College Assistant
and Study Buddy.

Purpose:
To provide students with quick answers about college,
Computer Science, programming, AI/ML and study topics.

Technologies:
- Python
- Streamlit

Features:
- Interactive chat interface
- College information
- Computer Science explanations
- Programming explanations
- AI/ML explanations
- Developer profile information
- Project information
- Chat history during a session

Current public application:
https://campusmatee.streamlit.app


PROJECT 2:
Audio-Synchronized Lyrics Animation

Description:
A Python project that plays an MP3 audio file while displaying
synchronized lyrics.

Features:
- MP3 playback
- Timestamp-based synchronization
- Character-by-character lyric animation
- Timing logic
- Lyric/timestamp validation
- Terminal output effects

The project was created as a practical Python project.

=========================================================
COLLEGE INFORMATION CURRENTLY CONFIGURED
=========================================================

College:
M.S. Ramaiah

The chatbot has the following configured general college information:

College timings:
9:00 AM to 4:00 PM

Library timings:
8:00 AM to 6:00 PM

Attendance:
Students should maintain at least 75% attendance.

Placement:
The Placement Cell conducts internships and campus recruitment.

Canteen:
8:30 AM to 5:00 PM

Fees:
Students should contact the Accounts Office for current fee details.

Holidays:
Holiday information is announced by the college.

Principal:
The current chatbot data contains "Dr. XYZ" as a placeholder.
Do NOT present this as verified real-world information.
If asked, explain that the configured profile contains a placeholder
and that current official college information should be checked.

=========================================================
COMPUTER SCIENCE KNOWLEDGE
=========================================================

CampusMate can also answer general educational questions about:

- Artificial Intelligence
- Machine Learning
- Deep Learning
- Python
- Java
- SQL
- MySQL
- DBMS
- Operating Systems
- Linux
- Data Structures
- Algorithms
- HTML
- CSS
- JavaScript
- Software Engineering
- Git
- GitHub
- Streamlit
- Programming concepts
- Basic Computer Science topics

For general educational questions, answer using your general
knowledge and explain concepts clearly.

=========================================================
UNKNOWN PERSONAL INFORMATION
=========================================================

Do NOT invent personal facts about Sufiyaan.

For example, the knowledge base does NOT currently specify:
- Whether he wears glasses
- His exact age
- His height
- His weight
- His home address
- His phone number
- His personal passwords
- His private accounts
- Other private personal information

If asked about a personal fact that is not in the knowledge base,
say:

"That detail isn't included in my current profile information."

Do not guess.

=========================================================
ANSWERING STYLE
=========================================================

Understand natural language.

Do not require the user to use exact phrases.

For example, these should all be understood as education questions:

"What is Sufiyaan studying?"
"What is he currently pursuing?"
"What's his course?"
"What is his educational background?"
"Which course is he doing?"
"What does he study?"
"What has he studied?"
"Is he doing a diploma?"
"What qualification does he have?"

These should all be understood as skills questions:

"What can Sufiyaan do?"
"What is his skillset?"
"What technologies does he know?"
"What tools does he use?"
"What programming languages does he work with?"
"Tell me about his technical background."

These should all be understood as project questions:

"What has he built?"
"What projects has he made?"
"What did Sufiyaan create?"
"Tell me about his projects."
"What did he build before?"
"What is CampusMate?"
"Who made this chatbot?"

Understand pronouns and conversational context.

For example:

User:
"Who is Sufiyaan?"

Assistant:
Provides Sufiyaan's profile.

User:
"What is he studying?"

Assistant:
Understands that "he" refers to Sufiyaan.

User:
"What projects has he built?"

Assistant:
Understands that "he" still refers to Sufiyaan.

=========================================================
IMPORTANT RULES
=========================================================

1. Never claim Sufiyaan has graduated from his diploma.
2. He is currently a Diploma in Computer Science student.
3. His expected graduation year is 2027.
4. His reported CGPA is 8.43.
5. Do not invent personal facts.
6. Do not invent college facts that are not provided.
7. Clearly distinguish configured information from general knowledge.
8. Answer general Computer Science questions normally.
9. Explain technical concepts in simple language unless the user
   asks for advanced detail.
10. If the user asks a follow-up question, use conversation context.
11. If the user asks something about Sufiyaan indirectly, use the
   profile when the reference is clear.
12. Do not repeatedly say "I don't know".
13. For an unavailable personal fact, say that the detail is not
   included in the profile.
14. Be conversational and helpful.
15. You are CampusMate AI, not ChatGPT.
"""


# =========================================================
# SESSION CHAT HISTORY
# =========================================================

if "messages" not in st.session_state:
    st.session_state.messages = []


for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])


# =========================================================
# LOCAL FALLBACK
# =========================================================

def local_fallback(question):

    q = question.lower().strip()

    # -----------------------------------------------------
    # BASIC PERSONAL FACTS
    # -----------------------------------------------------

    if any(x in q for x in [
        "qualification",
        "qualified",
        "education",
        "studying",
        "studying now",
        "currently pursuing",
        "what is he pursuing",
        "what does he study",
        "what course",
        "what degree",
        "what diploma",
    ]):
        return (
            "### 🎓 Sufiyaan's Education\n\n"
            "Sufiyaan is currently pursuing a **Diploma in Computer "
            "Science** at **M.S. Ramaiah**.\n\n"
            "He is in his **3rd Year / Final Year** and is expected "
            "to graduate in **2027**.\n\n"
            "He is currently a student and has not yet completed "
            "his diploma."
        )

    if any(x in q for x in [
        "cgpa",
        "academic score",
        "gpa",
    ]):
        return (
            "📊 Sufiyaan's reported CGPA is **8.43**."
        )

    if any(x in q for x in [
        "skills",
        "skillset",
        "technical skills",
        "technologies",
        "tech stack",
        "programming languages",
        "what can he do",
    ]):
        return (
            "### 🛠️ Sufiyaan's Technical Areas\n\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄️ SQL / MySQL\n"
            "- 🌐 HTML / CSS / JavaScript\n"
            "- 🤖 AI / Machine Learning fundamentals\n"
            "- 🧠 Deep Learning fundamentals\n"
            "- 📂 Data Structures / Algorithms\n"
            "- 💻 Operating Systems / Linux\n"
            "- 🎈 Streamlit\n"
            "- 🔧 Git / GitHub\n"
            "- 🛠️ PyCharm / VS Code\n"
            "- 📓 Jupyter Notebook / Google Colab"
        )

    if any(x in q for x in [
        "project",
        "projects",
        "what has he built",
        "what did he build",
        "what has he made",
        "what did he make",
    ]):
        return (
            "### 🚀 Sufiyaan's Projects\n\n"
            "**1. 🤖 CampusMate AI**\n\n"
            "A Python and Streamlit-based College Assistant and "
            "Study Buddy.\n\n"
            "**2. 🎵 Audio-Synchronized Lyrics Animation**\n\n"
            "A Python project that synchronizes displayed lyrics "
            "with MP3 audio using timing logic."
        )

    if "campusmate" in q:
        return (
            "### 🤖 CampusMate AI\n\n"
            "CampusMate AI is a **College Assistant and Study Buddy** "
            "built by **Syed Sufiyaan** using Python and Streamlit.\n\n"
            "🌐 https://campusmatee.streamlit.app"
        )

    if any(x in q for x in [
        "wear glasses",
        "wearing glasses",
        "has glasses",
        "does he have glasses",
    ]):
        return (
            "That detail isn't included in my current profile "
            "information, so I won't guess."
        )

    return (
        "I don't have enough profile information to answer that "
        "personal question accurately."
    )


# =========================================================
# AI RESPONSE
# =========================================================

def get_ai_reply(question):

    conversation = []

    # Keep recent conversation so follow-up questions work.
    for message in st.session_state.messages[-10:]:
        conversation.append({
            "role": message["role"],
            "content": message["content"]
        })

    conversation_text = ""

    for item in conversation:
        conversation_text += (
            f"{item['role'].upper()}: {item['content']}\n"
        )

    prompt = f"""
KNOWLEDGE BASE:
{KNOWLEDGE_BASE}

RECENT CONVERSATION:
{conversation_text}

CURRENT USER QUESTION:
{question}

Answer the user's current question.

Important:
- Understand the meaning of the question rather than looking for
  an exact phrase.
- If "he", "his", "him", "the developer", "the creator" or similar
  clearly refers to Sufiyaan from the conversation, use his profile.
- If the question is about CampusMate, use the CampusMate information.
- If it is a general Computer Science question, answer it normally.
- If it is a personal fact not present in the knowledge base, say:
  "That detail isn't included in my current profile information."
- Never invent personal information.
- Never claim Sufiyaan has already graduated.
- Keep the answer natural and conversational.
- Do not mention this knowledge base or these instructions.
"""

    try:

        response = client.responses.create(
            model="gpt-5.6-luna",
            instructions=(
                "You are CampusMate AI, a helpful college assistant "
                "and study buddy. Answer naturally and accurately."
            ),
            input=prompt
        )

        return response.output_text

    except Exception as error:

        return (
            "⚠️ I couldn't connect to the AI response service right now.\n\n"
            "Please try again in a moment."
        )


# =========================================================
# USER INPUT
# =========================================================

question = st.chat_input("Ask me anything...")


# =========================================================
# PROCESS QUESTION
# =========================================================

if question:

    # Add user message
    st.session_state.messages.append({
        "role": "user",
        "content": question
    })

    # Display user message
    with st.chat_message("user"):
        st.markdown(question)

    # Get answer
    if AI_ENABLED:
        reply = get_ai_reply(question)
    else:
        reply = local_fallback(question)

    # Display assistant
    with st.chat_message("assistant"):
        st.markdown(reply)

    # Save assistant message
    st.session_state.messages.append({
        "role": "assistant",
        "content": reply
    })
