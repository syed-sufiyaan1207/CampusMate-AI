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

    q = question.lower()

    # ---------------- GREETINGS ----------------

    if any(word in q for word in ["hello","hi","hey"]):
        reply = "👋 Hello! I am CampusMate AI. How can I help you today?"

    elif "how are you" in q:
        reply = "😊 I'm doing great! Thanks for asking."

    elif "who are you" in q:
        reply = "🤖 I am CampusMate AI, your College Assistant and Study Buddy."

    elif "thank" in q:
        reply = "😊 You're welcome!"

    elif "bye" in q:
        reply = "👋 Goodbye! Have a nice day."

    # ---------------- COLLEGE ----------------

    elif any(word in q for word in ["timing","college time"]):
        reply = "🏫 College timings are 9:00 AM to 4:00 PM."

    elif "library" in q:
        reply = "📚 Library timings are 8:00 AM to 6:00 PM."

    elif "attendance" in q:
        reply = "✅ Students should maintain at least 75% attendance."

    elif "placement" in q:
        reply = "💼 The Placement Cell conducts internships and campus recruitment."

    elif "principal" in q:
        reply = "👨‍🏫 The Principal is Dr. XYZ."

    elif "fee" in q:
        reply = "💰 Please contact the Accounts Office for the latest fee details."

    elif "canteen" in q:
        reply = "🍔 Canteen timings are 8:30 AM to 5:00 PM."

    elif "holiday" in q:
        reply = "📅 Holiday information is announced by the college."

    # ---------------- STUDY ----------------

    elif "ai" in q or "artificial intelligence" in q:
        reply = """
### 🤖 Artificial Intelligence

Artificial Intelligence (AI) is a branch of computer science that enables machines to perform tasks that normally require human intelligence such as learning, reasoning, problem solving and decision making.
"""

    elif "machine learning" in q or "ml" in q:
        reply = """
### 📚 Machine Learning

Machine Learning is a branch of AI in which computers learn from data without being explicitly programmed.
"""

    elif "deep learning" in q:
        reply = """
### 🧠 Deep Learning

Deep Learning is a subset of Machine Learning that uses neural networks with multiple layers.
"""

    elif "python" in q:
        reply = """
### 🐍 Python

Python is a high-level programming language widely used in AI, Data Science, Automation and Web Development.
"""

    elif "java" in q:
        reply = """
### ☕

Java is an object-oriented programming language used for desktop, Android and enterprise applications.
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

    elif "operating system" in q or q == "os":
        reply = """
### 💻 Operating System

An Operating System manages computer hardware and software resources.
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
### ⚙ Algorithm

An algorithm is a step-by-step procedure to solve a problem.
"""

    elif "html" in q:
        reply = "🌐 HTML is the standard language used to create web pages."

    elif "css" in q:
        reply = "🎨 CSS is used to style HTML web pages."

    elif "javascript" in q:
        reply = "⚡ JavaScript makes web pages interactive."

    elif (
        "help" in q
        or "what can you do" in q
        or "what else can i ask" in q
        or "features" in q
    ):

        reply = """
# 🤖 CampusMate AI

I can answer questions about:

## 🎓 College

- College timings
- Library
- Attendance
- Fees
- Placement
- Principal
- Canteen
- Holidays

## 📚 Study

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

### Example Questions

• Explain AI

• What is Machine Learning?

• Explain Python

• Explain SQL

• Tell me about DBMS

• What are college timings?

• What is an Operating System?

• Explain Data Structures
"""

    else:

        reply = """
❌ Sorry, I don't know the answer yet.

Type **help** to see everything I can do.
"""

    with st.chat_message("assistant"):
        st.markdown(reply)

    st.session_state.messages.append(
        {
            "role": "assistant",
            "content": reply
        }
    )