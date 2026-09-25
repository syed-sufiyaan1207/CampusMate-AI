import streamlit as st

# ---------------- PAGE ----------------
st.set_page_config(
    page_title="CampusMate AI",
    page_icon="🤖",
)

st.title("🤖 CampusMate AI")
st.subheader("🎓 College Assistant & 📚 Study Buddy")

# ---------------- CHAT HISTORY ----------------
if "messages" not in st.session_state:
    st.session_state.messages = []

for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])

# ---------------- USER INPUT ----------------
question = st.chat_input("Ask me anything...")

if question:

    st.session_state.messages.append(
        {"role": "user", "content": question}
    )

    with st.chat_message("user"):
        st.markdown(question)

    q = question.lower().strip()

    # =========================================================
    # 🤖 CAMPUSMATE AI PROJECT EXPLANATION
    # =========================================================

    if (
        "explain campusmate ai project" in q
        or "explain campusmate project" in q
        or "describe campusmate ai project" in q
        or "describe campusmate project" in q
        or "tell me about campusmate ai project" in q
        or "tell me about campusmate project" in q
        or "how does campusmate ai work" in q
        or "how does campusmate work" in q
        or "campusmate project explanation" in q
    ):
        reply = """
## 🤖 CampusMate AI — College Assistant & Study Buddy

**CampusMate AI** is a Python and Streamlit-based college assistant and
study-buddy chatbot created by **Syed Sufiyaan**.

### 🎯 Objective

The main goal of CampusMate AI is to provide students with quick and
simple answers to common college, study, programming, and computer
science questions.

### 🛠 Technologies Used

- 🐍 **Python** — Core programming language
- 🎈 **Streamlit** — Used to create the interactive web application

### ⚙️ How It Works

CampusMate takes a user's question through the chat interface and
processes the text using programmed question-matching logic.

It identifies keywords or phrases in the question and selects the
relevant response from its knowledge base.

### 📚 Knowledge Areas

- 🎓 College information
- 🤖 Artificial Intelligence
- 🧠 Machine Learning
- 🧠 Deep Learning
- 🐍 Python
- ☕ Java
- 🗄 SQL & DBMS
- 💻 Operating Systems
- 📂 Data Structures
- ⚙️ Algorithms
- 🌐 HTML, CSS and JavaScript
- 🎵 Project information

### 💡 Main Features

- Interactive chat interface
- College-related information
- Technical study assistance
- Project explanations
- Help menu
- Session chat history
- Public web application

### 🚀 Deployment

The application is deployed using **Streamlit Community Cloud**.

🌐 **Live Demo:**  
https://campusmatee.streamlit.app

### 👨‍💻 Developer

**Syed Sufiyaan**  
Diploma in Computer Science  
M.S. Ramaiah

CampusMate AI was built as a practical project to demonstrate Python
programming, web application development, chatbot logic, and
problem-solving.
"""

    # =========================================================
    # 🤖 GENERAL CAMPUSMATE
    # =========================================================

    elif (
        "what is campusmate" in q
        or "what is campus mate" in q
        or "tell me about campusmate" in q
        or "tell me about campus mate" in q
        or "what does campusmate do" in q
        or "what does campus mate do" in q
        or "explain campusmate" in q
        or "about campusmate" in q
    ):
        reply = """
### 🤖 CampusMate AI

**CampusMate AI** is a College Assistant and Study Buddy created to
help students with college-related and technical questions.

It can provide information about:

- 🎓 College
- 📚 Study topics
- 🐍 Python
- ☕ Java
- 🤖 Artificial Intelligence
- 🧠 Machine Learning
- 💻 Operating Systems
- 🗄 SQL & DBMS
- 📂 Data Structures
- 🌐 Web technologies
- 📝 Exam preparation

CampusMate AI is built using **Python and Streamlit**.

🌐 **Live Demo:**  
https://campusmatee.streamlit.app
"""

    # =========================================================
    # 👤 SUFIYAAN
    # =========================================================

    elif (
        "who is sufiyaan" in q
        or "who is sufiyan" in q
        or "who is sufi" in q
        or "tell me about sufiyaan" in q
        or "tell me about sufi" in q
        or "about sufiyaan" in q
        or "about sufi" in q
    ):
        reply = """
### 👨‍💻 Syed Sufiyaan

**Syed Sufiyaan** is a Computer Science Diploma student at
**M.S. Ramaiah**.

- 🎓 Course: Diploma in Computer Science
- 📚 Year: 3rd Year
- 🎯 Expected Graduation: 2027
- 🤖 Career Goal: AI/ML Engineer
- 🐍 Programming: Python
- 🌐 Web: HTML
- 🗄 Database: MySQL

He has built projects including:

- 🤖 **CampusMate AI — College Assistant & Study Buddy**
- 🎵 **Audio-Synchronized Lyrics Animation**

He is interested in Python, AI/ML, software development and building
practical projects.
"""

    # =========================================================
    # 👨‍💻 SUFIYAAN SKILLS
    # =========================================================

    elif (
        "sufiyaan skills" in q
        or "what skills does sufiyaan have" in q
        or "what are sufiyaan skills" in q
        or "sufi skills" in q
    ):
        reply = """
### 🛠 Sufiyaan's Skills

- 🐍 Python
- 🌐 HTML
- 🗄 MySQL
- 🤖 Machine Learning
- 🧠 Deep Learning
- 📓 Jupyter Notebook
- ☁️ Google Colab
- 🐍 PyCharm
- 💻 Visual Studio Code
"""

    # =========================================================
    # 🎵 LYRICS PROJECT
    # =========================================================

    elif (
        "lyrics project" in q
        or "lyrics synchronization" in q
        or "audio synchronized lyrics" in q
        or "audio lyrics project" in q
        or "lyrics animation" in q
    ):
        reply = """
### 🎵 Audio-Synchronized Lyrics Animation

This is a Python project that plays an MP3 audio file while displaying
synchronized lyrics.

Features include:

- 🎵 MP3 audio playback
- 📝 Synchronized lyrics
- ⏱ Timestamp-based timing
- 🔤 Character-by-character animation
- 🎨 ANSI terminal colors
- ✅ Lyric/timestamp mismatch validation

The project uses Python timing logic to keep the displayed lyrics
synchronized with the audio.
"""

    # =========================================================
    # 🤖 CAMPUSMATE PROJECT
    # =========================================================

    elif (
        "campusmate project" in q
        or "how was campusmate made" in q
        or "how is campusmate made" in q
        or "who created campusmate" in q
        or "who made campusmate" in q
        or "creator of campusmate" in q
    ):
        reply = """
### 🤖 CampusMate AI Project

CampusMate AI was created by **Syed Sufiyaan**.

It is built using:

- 🐍 Python
- 🎈 Streamlit

The project is designed as a college assistant and study buddy.

🌐 **Live Demo:**  
https://campusmatee.streamlit.app
"""

    # =========================================================
    # 👋 GREETINGS
    # =========================================================

    elif q in [
        "hello",
        "hi",
        "hey",
        "hii",
        "hiii",
        "hello campusmate"
    ]:
        reply = "👋 Hello! I am CampusMate AI. How can I help you today?"

    elif "how are you" in q:
        reply = "😊 I'm doing great! Thanks for asking."

    elif "who are you" in q:
        reply = "🤖 I am CampusMate AI, your College Assistant and Study Buddy."

    elif "thank" in q:
        reply = "😊 You're welcome!"

    elif q in ["bye", "goodbye", "see you"]:
        reply = "👋 Goodbye! Have a nice day."

    # =========================================================
    # 🎓 COLLEGE
    # =========================================================

    elif (
        "college timing" in q
        or "college timings" in q
        or "college time" in q
    ):
        reply = "🏫 College timings are 9:00 AM to 4:00 PM."

    elif "library" in q:
        reply = "📚 Library timings are 8:00 AM to 6:00 PM."

    elif "attendance" in q:
        reply = "✅ Students should maintain at least 75% attendance."

    elif "placement" in q:
        reply = "💼 The Placement Cell conducts internships and campus recruitment."

    elif "principal" in q:
        reply = "👨‍🏫 The Principal is Dr. XYZ."

    elif "fee" in q or "fees" in q:
        reply = "💰 Please contact the Accounts Office for the latest fee details."

    elif "canteen" in q:
        reply = "🍔 Canteen timings are 8:30 AM to 5:00 PM."

    elif "holiday" in q:
        reply = "📅 Holiday information is announced by the college."

    # =========================================================
    # 📚 STUDY / TECHNICAL
    # =========================================================

    elif "deep learning" in q:
        reply = """
### 🧠 Deep Learning

Deep Learning is a subset of Machine Learning that uses neural
networks with multiple layers.
"""

    elif (
        "machine learning" in q
        or q == "ml"
        or "what is ml" in q
    ):
        reply = """
### 📚 Machine Learning

Machine Learning is a branch of AI in which computers learn patterns
from data without being explicitly programmed for every task.
"""

  elif (
    "artificial intelligence" in q
    or "ai" in q.split()
    or "what is ai" in q
    or "what ai is" in q
    or "what does ai mean" in q
    or "what is the meaning of ai" in q
    or "define ai" in q
    or "define artificial intelligence" in q
    or "explain ai" in q
    or "explain what ai is" in q
    or "tell me about ai" in q
):
    reply = """
### 🤖 Artificial Intelligence

**Artificial Intelligence (AI)** is a branch of Computer Science that
enables machines and computer systems to perform tasks that normally
require human intelligence.

AI systems can perform tasks such as:

- 🧠 Learning
- 🔍 Reasoning
- 🧩 Problem solving
- 🗣️ Understanding language
- 👁️ Recognizing images
- 📊 Making decisions

### Example

Virtual assistants, recommendation systems, facial recognition and
chatbots are common applications of Artificial Intelligence.

**In simple words:**  
AI makes computers capable of performing tasks that normally require
human intelligence.
"""
    elif "python" in q:
        reply = """
### 🐍 Python

Python is a high-level programming language widely used in AI,
Data Science, Automation and Web Development.
"""

    elif "java" in q:
        reply = """
### ☕ Java

Java is an object-oriented programming language used for desktop,
Android and enterprise applications.
"""

    elif "sql" in q:
        reply = """
### 🗄 SQL

SQL stands for Structured Query Language.

It is used to create, manage and retrieve data from databases.
"""

    elif "dbms" in q:
        reply = """
### 💾 DBMS

DBMS stands for Database Management System.

It helps users store, organize and retrieve data efficiently.
"""

    elif (
        "operating system" in q
        or q == "os"
        or "what is os" in q
    ):
        reply = """
### 💻 Operating System

An Operating System manages computer hardware and software resources
and provides services for applications.
"""

    elif "data structure" in q:
        reply = """
### 📂 Data Structure

A Data Structure is a way of organizing data efficiently.

Examples:

• Array  
• Stack  
• Queue  
• Linked List
"""

    elif "algorithm" in q:
        reply = """
### ⚙️ Algorithm

An algorithm is a step-by-step procedure used to solve a problem or
perform a task.
"""

    elif "html" in q:
        reply = "🌐 HTML is the standard language used to create web pages."

    elif "css" in q:
        reply = "🎨 CSS is used to style HTML web pages."

    elif "javascript" in q:
        reply = "⚡ JavaScript makes web pages interactive."

    # =========================================================
    # 🆘 HELP
    # =========================================================

    elif (
        q == "help"
        or "what can you do" in q
        or "what else can i ask" in q
        or "features" in q
    ):
        reply = """
# 🤖 CampusMate AI

I can answer questions about:

### 👤 Sufiyaan

- Who is Sufiyaan?
- What are Sufiyaan's skills?
- What projects has Sufiyaan built?
- What is Sufiyaan's career goal?

### 🤖 CampusMate

- What is CampusMate?
- What does CampusMate do?
- Who created CampusMate?
- How was CampusMate made?
- Explain the CampusMate AI project.

### 🎓 College

- College timings
- Library
- Attendance
- Fees
- Placement
- Principal
- Canteen
- Holidays

### 📚 Study

- AI
- Machine Learning
- Deep Learning
- Python
- Java
- SQL
- DBMS
- Operating System
- Data Structures
- Algorithms
- HTML
- CSS
- JavaScript

### 🎵 Projects

- Lyrics synchronization project
- CampusMate AI project
"""

    # =========================================================
    # ❌ UNKNOWN QUESTION
    # =========================================================

    else:
        reply = """
❌ I don't have that topic in my current knowledge base yet.

Try asking me about:

• CampusMate AI  
• Sufiyaan  
• College  
• Python  
• Java  
• AI / Machine Learning  
• SQL / DBMS  
• Operating Systems  
• Data Structures  
• Projects  
• Study topics  

Type **help** to see what I can do.
"""

    # ---------------- ASSISTANT RESPONSE ----------------

    with st.chat_message("assistant"):
        st.markdown(reply)

    st.session_state.messages.append(
        {
            "role": "assistant",
            "content": reply
        }
    )
