import streamlit as st

# =========================================================
# PAGE
# =========================================================

st.set_page_config(
    page_title="CampusMate AI",
    page_icon="🤖",
)

st.title("🤖 CampusMate AI")
st.subheader("🎓 College Assistant & 📚 Study Buddy")


# =========================================================
# CHAT HISTORY
# =========================================================

if "messages" not in st.session_state:
    st.session_state.messages = []

for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])


# =========================================================
# USER INPUT
# =========================================================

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

**CampusMate AI** is a Python and Streamlit-based college assistant
and study-buddy chatbot created by **Syed Sufiyaan**.

### 🎯 Objective

The main goal of CampusMate AI is to provide students with quick
and simple answers to common college, study, programming, and
computer science questions.

### 🛠 Technologies Used

- 🐍 **Python** — Core programming language
- 🎈 **Streamlit** — Used to create the interactive web application

### ⚙️ How It Works

CampusMate takes a user's question through the chat interface and
processes the text using programmed question-matching logic.

It identifies relevant keywords and question patterns and then
selects an appropriate response from its knowledge base.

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
- Natural question variations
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

CampusMate AI was built as a practical project to demonstrate
Python programming, web application development, chatbot logic,
and problem-solving.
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

**CampusMate AI** was created by **Syed Sufiyaan**.

It is built using:

- 🐍 Python
- 🎈 Streamlit

The project is designed as a **College Assistant and Study Buddy**.

It can answer questions related to:

- 🎓 College information
- 🤖 Artificial Intelligence
- 🧠 Machine Learning
- 🐍 Python
- ☕ Java
- 🗄 SQL
- 💻 Operating Systems
- 📂 Data Structures
- ⚙️ Algorithms
- 🌐 Web technologies

The chatbot uses programmed question-matching and intent patterns
to provide suitable responses.

🌐 **Live Demo:**
https://campusmatee.streamlit.app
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

**CampusMate AI** is a College Assistant and Study Buddy created
to help students with college-related and technical questions.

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

He is interested in Python, AI/ML, software development and
building practical projects.
"""


    # =========================================================
    # 👨‍💻 SUFIYAAN SKILLS
    # =========================================================

    elif (
        "sufiyaan skills" in q
        or "what skills does sufiyaan have" in q
        or "what are sufiyaan skills" in q
        or "sufi skills" in q
        or "skills of sufiyaan" in q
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
        or "lyrics project explain" in q
    ):
        reply = """
### 🎵 Audio-Synchronized Lyrics Animation

This is a Python project that plays an MP3 audio file while
displaying synchronized lyrics.

### Features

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
    # 👋 GREETINGS
    # =========================================================

    elif q in [
        "hello",
        "hi",
        "hey",
        "hii",
        "hiii",
        "hello campusmate",
        "hi campusmate",
        "hey campusmate"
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
        or "what time does college start" in q
        or "when does college start" in q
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
    # 📚 ARTIFICIAL INTELLIGENCE
    # =========================================================

    elif (
        "artificial intelligence" in q
        or "ai" in q.split()
    ):

        # AI EXAMPLES / APPLICATIONS

        if any(word in q for word in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications",
            "where is ai used",
            "where do we use ai"
        ]):
            reply = """
### 🤖 Applications of Artificial Intelligence

AI is used in many areas, such as:

- 🗣️ Voice assistants
- 🤖 Chatbots
- 👁️ Facial recognition
- 🎬 Recommendation systems
- 🚗 Self-driving technology
- 🏥 Healthcare systems
- 💳 Fraud detection
- 🎮 Gaming

### Example

Netflix and YouTube use AI-based recommendation systems to suggest
content to users.
"""


        # AI IMPORTANCE / BENEFITS

        elif any(word in q for word in [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages"
        ]):
            reply = """
### 🤖 Importance of Artificial Intelligence

AI is important because it helps computer systems perform tasks
that normally require human intelligence.

### Benefits

- ⚡ Automation of repetitive tasks
- 📊 Faster data analysis
- 🎯 Improved decision making
- 🧠 Pattern recognition
- ⏱️ Saves time
- 🤖 Enables intelligent applications

AI is widely used in healthcare, education, finance, transportation
and many other fields.
"""


        # AI VS ML

        elif any(word in q for word in [
            "difference",
            "different",
            "compare",
            "comparison"
        ]):
            reply = """
### 🤖 AI vs Machine Learning

**Artificial Intelligence (AI)** is the broader field of creating
systems that can perform tasks requiring human-like intelligence.

**Machine Learning (ML)** is a branch of AI where computers learn
patterns from data.

### In simple words:

**AI = Broad concept**

**ML = One approach used within AI**
"""


        # AI DEFINITION / EXPLANATION

        else:
            reply = """
### 🤖 Artificial Intelligence

**Artificial Intelligence (AI)** is a branch of Computer Science
that enables machines and computer systems to perform tasks that
normally require human intelligence.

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


    # =========================================================
    # 📚 MACHINE LEARNING
    # =========================================================

    elif (
        "machine learning" in q
        or q == "ml"
        or "what is ml" in q
        or "what does ml mean" in q
    ):

        if any(word in q for word in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications"
        ]):
            reply = """
### 📚 Machine Learning Applications

Machine Learning is used in:

- 🎬 Movie recommendations
- 📧 Spam detection
- 💳 Fraud detection
- 🏥 Disease prediction
- 🛒 Product recommendations
- 🎤 Speech recognition
- 📈 Prediction systems
"""


        elif any(word in q for word in [
            "difference",
            "different",
            "compare",
            "comparison"
        ]):
            reply = """
### 📚 AI vs Machine Learning

**Artificial Intelligence (AI)** is the broader concept of making
machines perform intelligent tasks.

**Machine Learning (ML)** is a branch of AI where computers learn
patterns from data.

### In simple words:

**AI = Broad field**

**ML = Technique used within AI**
"""


        elif any(word in q for word in [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages"
        ]):
            reply = """
### 📚 Benefits of Machine Learning

- 📊 Finds patterns in large datasets
- ⚡ Automates prediction tasks
- 🎯 Improves predictions with more data
- 🤖 Supports intelligent applications
- ⏱️ Reduces manual work
"""


        else:
            reply = """
### 📚 Machine Learning

Machine Learning is a branch of Artificial Intelligence in which
computers learn patterns from data and use those patterns to make
predictions or decisions.

### Example

A recommendation system can learn from a user's previous activity
and suggest products or videos.

**In simple words:**

Machine Learning allows computers to learn from data.
"""


    # =========================================================
    # 🧠 DEEP LEARNING
    # =========================================================

    elif "deep learning" in q:

        if any(word in q for word in [
            "difference",
            "different",
            "compare",
            "comparison"
        ]):
            reply = """
### 🧠 Machine Learning vs Deep Learning

**Machine Learning** uses algorithms to learn patterns from data.

**Deep Learning** is a subset of Machine Learning that uses
multi-layer neural networks.

### In simple words:

AI → Machine Learning → Deep Learning
"""


        elif any(word in q for word in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications"
        ]):
            reply = """
### 🧠 Deep Learning Applications

Deep Learning is commonly used in:

- 👁️ Image recognition
- 🗣️ Speech recognition
- 🚗 Autonomous vehicles
- 🤖 Generative AI
- 📝 Natural Language Processing
- 🎮 Game AI
"""


        else:
            reply = """
### 🧠 Deep Learning

Deep Learning is a subset of Machine Learning that uses neural
networks with multiple layers.

It is especially useful for complex tasks involving images, audio,
video and natural language.

**In simple words:**

Deep Learning uses multi-layer neural networks to learn from large
amounts of data.
"""


    # =========================================================
    # 🐍 PYTHON
    # =========================================================

    elif "python" in q:

        if any(word in q for word in [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages",
            "popular"
        ]):
            reply = """
### 🐍 Why is Python Popular?

Python is popular because:

- ✅ Easy to learn
- 📖 Simple syntax
- 🤖 Widely used in AI and ML
- 📊 Useful for Data Science
- 🌐 Used in Web Development
- ⚙️ Supports Automation
- 📚 Has many libraries
"""


        elif any(word in q for word in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications"
        ]):
            reply = """
### 🐍 Python Applications

Python is used for:

- 🤖 Artificial Intelligence
- 🧠 Machine Learning
- 📊 Data Science
- 🌐 Web Development
- ⚙️ Automation
- 🎮 Game Development
- 📝 Scripting
"""


        else:
            reply = """
### 🐍 Python

Python is a high-level, general-purpose programming language known
for its simple and readable syntax.

It is widely used in:

- Artificial Intelligence
- Machine Learning
- Data Science
- Automation
- Web Development

**In simple words:**

Python is a beginner-friendly programming language that can be used
to build many different types of applications.
"""


    # =========================================================
    # ☕ JAVA
    # =========================================================

    elif "java" in q:

        if any(word in q for word in [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages"
        ]):
            reply = """
### ☕ Advantages of Java

- 🔄 Platform independent
- 🔐 Secure
- 🧩 Object-oriented
- 💪 Robust
- 📦 Large library ecosystem
- 🏢 Widely used in enterprise applications
"""


        elif any(word in q for word in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications"
        ]):
            reply = """
### ☕ Java Applications

Java is commonly used for:

- 📱 Android applications
- 🖥️ Desktop applications
- 🏢 Enterprise software
- 🌐 Web applications
- ☁️ Backend systems
"""


        else:
            reply = """
### ☕ Java

Java is a high-level, object-oriented programming language.

It is commonly used for:

- 🖥️ Desktop applications
- 📱 Android applications
- 🏢 Enterprise software
- 🌐 Web applications

One of Java's important features is platform independence.
"""


    # =========================================================
    # 🗄 SQL
    # =========================================================

    elif "sql" in q:

        if any(word in q for word in [
            "example",
            "examples",
            "query",
            "queries"
        ]):
            reply = """
### 🗄️ SQL Example

SQL can be used to retrieve data from a database.

```sql
SELECT * FROM students;
