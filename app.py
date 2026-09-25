import streamlit as st


# =========================================================
# PAGE
# =========================================================

st.set_page_config(
    page_title="CampusMate AI",
    page_icon="🤖"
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
# RESPONSE FUNCTION
# =========================================================

def get_reply(question):

    q = question.lower().strip()
    words = set(
        q.replace("?", "")
        .replace("!", "")
        .replace(",", "")
        .split()
    )

    # =====================================================
    # 🤖 CAMPUSMATE AI PROJECT
    # =====================================================

    if any(x in q for x in [
        "explain campusmate ai project",
        "explain campusmate project",
        "describe campusmate ai project",
        "describe campusmate project",
        "tell me about campusmate ai project",
        "tell me about campusmate project",
        "how does campusmate ai work",
        "how does campusmate work",
        "campusmate project explanation"
    ]):

        return (
            "## 🤖 CampusMate AI — College Assistant & Study Buddy\n\n"
            "**CampusMate AI** is a Python and Streamlit-based college "
            "assistant and study-buddy chatbot created by **Syed Sufiyaan**.\n\n"

            "### 🎯 Objective\n\n"
            "It provides quick answers to common college, study, "
            "programming, and computer science questions.\n\n"

            "### 🛠 Technologies Used\n\n"
            "- 🐍 **Python** — Core programming language\n"
            "- 🎈 **Streamlit** — Web application framework\n\n"

            "### ⚙️ How It Works\n\n"
            "The chatbot receives a question, identifies relevant "
            "keywords and question patterns, and selects a suitable "
            "response from its programmed knowledge base.\n\n"

            "### 📚 Knowledge Areas\n\n"
            "- 🎓 College information\n"
            "- 🤖 Artificial Intelligence\n"
            "- 🧠 Machine Learning\n"
            "- 🧠 Deep Learning\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄 SQL & DBMS\n"
            "- 💻 Operating Systems\n"
            "- 📂 Data Structures\n"
            "- ⚙️ Algorithms\n"
            "- 🌐 HTML, CSS and JavaScript\n"
            "- 🎵 Project information\n\n"

            "### 💡 Main Features\n\n"
            "- Interactive chat interface\n"
            "- College information\n"
            "- Technical study assistance\n"
            "- Project explanations\n"
            "- Natural question variations\n"
            "- Session chat history\n\n"

            "### 🚀 Deployment\n\n"
            "The application is deployed using **Streamlit Community Cloud**.\n\n"
            "🌐 **Live Demo:** https://campusmatee.streamlit.app\n\n"

            "### 👨‍💻 Developer\n\n"
            "**Syed Sufiyaan**  \n"
            "Diploma in Computer Science  \n"
            "M.S. Ramaiah"
        )


    # =====================================================
    # 🤖 CAMPUSMATE PROJECT
    # =====================================================

    if (
        "campusmate project" in q
        or "how was campusmate made" in q
        or "how is campusmate made" in q
        or "who created campusmate" in q
        or "who made campusmate" in q
        or "creator of campusmate" in q
    ):

        return (
            "### 🤖 CampusMate AI Project\n\n"
            "**CampusMate AI** was created by **Syed Sufiyaan**.\n\n"

            "It is built using:\n\n"
            "- 🐍 Python\n"
            "- 🎈 Streamlit\n\n"

            "The project is designed as a **College Assistant and "
            "Study Buddy**.\n\n"

            "It can answer questions related to:\n\n"
            "- 🎓 College information\n"
            "- 🤖 Artificial Intelligence\n"
            "- 🧠 Machine Learning\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄 SQL\n"
            "- 💻 Operating Systems\n"
            "- 📂 Data Structures\n"
            "- ⚙️ Algorithms\n"
            "- 🌐 Web technologies\n\n"

            "The chatbot uses programmed question-matching and "
            "intent patterns to provide suitable responses.\n\n"

            "🌐 **Live Demo:** https://campusmatee.streamlit.app"
        )


    # =====================================================
    # 🤖 GENERAL CAMPUSMATE
    # =====================================================

    if (
        "what is campusmate" in q
        or "what is campus mate" in q
        or "tell me about campusmate" in q
        or "tell me about campus mate" in q
        or "what does campusmate do" in q
        or "what does campus mate do" in q
        or q == "explain campusmate"
        or "about campusmate" in q
    ):

        return (
            "### 🤖 CampusMate AI\n\n"
            "**CampusMate AI** is a College Assistant and Study Buddy "
            "created to help students with college-related and "
            "technical questions.\n\n"

            "It can provide information about:\n\n"
            "- 🎓 College\n"
            "- 📚 Study topics\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🤖 Artificial Intelligence\n"
            "- 🧠 Machine Learning\n"
            "- 💻 Operating Systems\n"
            "- 🗄 SQL & DBMS\n"
            "- 📂 Data Structures\n"
            "- 🌐 Web technologies\n"
            "- 📝 Exam preparation\n\n"

            "CampusMate AI is built using **Python and Streamlit**.\n\n"

            "🌐 **Live Demo:** https://campusmatee.streamlit.app"
        )


    # =====================================================
    # 👤 SUFIYAAN
    # =====================================================

    if (
        "who is sufiyaan" in q
        or "who is sufiyan" in q
        or "who is sufi" in q
        or "tell me about sufiyaan" in q
        or "tell me about sufi" in q
        or "about sufiyaan" in q
        or "about sufi" in q
    ):

        return (
            "### 👨‍💻 Syed Sufiyaan\n\n"
            "**Syed Sufiyaan** is a Computer Science Diploma student "
            "at **M.S. Ramaiah**.\n\n"

            "- 🎓 Course: Diploma in Computer Science\n"
            "- 📚 Year: 3rd Year\n"
            "- 🎯 Expected Graduation: 2027\n"
            "- 🤖 Career Goal: AI/ML Engineer\n"
            "- 🐍 Programming: Python\n"
            "- 🌐 Web: HTML\n"
            "- 🗄 Database: MySQL\n\n"

            "Projects include:\n\n"
            "- 🤖 **CampusMate AI — College Assistant & Study Buddy**\n"
            "- 🎵 **Audio-Synchronized Lyrics Animation**"
        )


    # =====================================================
    # 👨‍💻 SUFIYAAN SKILLS
    # =====================================================

    if (
        "sufiyaan skills" in q
        or "what skills does sufiyaan have" in q
        or "what are sufiyaan skills" in q
        or "sufi skills" in q
        or "skills of sufiyaan" in q
    ):

        return (
            "### 🛠 Sufiyaan's Skills\n\n"
            "- 🐍 Python\n"
            "- 🌐 HTML\n"
            "- 🗄 MySQL\n"
            "- 🤖 Machine Learning\n"
            "- 🧠 Deep Learning\n"
            "- 📓 Jupyter Notebook\n"
            "- ☁️ Google Colab\n"
            "- 🐍 PyCharm\n"
            "- 💻 Visual Studio Code"
        )


    # =====================================================
    # 🎵 LYRICS PROJECT
    # =====================================================

    if any(x in q for x in [
        "lyrics project",
        "lyrics synchronization",
        "audio synchronized lyrics",
        "audio lyrics project",
        "lyrics animation"
    ]):

        return (
            "### 🎵 Audio-Synchronized Lyrics Animation\n\n"
            "This is a Python project that plays an MP3 audio file "
            "while displaying synchronized lyrics.\n\n"

            "### Features\n\n"
            "- 🎵 MP3 audio playback\n"
            "- 📝 Synchronized lyrics\n"
            "- ⏱ Timestamp-based timing\n"
            "- 🔤 Character-by-character animation\n"
            "- 🎨 ANSI terminal colors\n"
            "- ✅ Lyric/timestamp mismatch validation\n\n"

            "The project uses Python timing logic to keep the "
            "displayed lyrics synchronized with the audio."
        )


    # =====================================================
    # 👋 GREETINGS
    # =====================================================

    if q in [
        "hello",
        "hi",
        "hey",
        "hii",
        "hiii",
        "hello campusmate",
        "hi campusmate",
        "hey campusmate"
    ]:

        return "👋 Hello! I am CampusMate AI. How can I help you today?"


    if "how are you" in q:
        return "😊 I'm doing great! Thanks for asking."


    if "who are you" in q:
        return (
            "🤖 I am CampusMate AI, your College Assistant "
            "and Study Buddy."
        )


    if "thank" in q:
        return "😊 You're welcome!"


    if q in ["bye", "goodbye", "see you"]:
        return "👋 Goodbye! Have a nice day."


    # =====================================================
    # 🎓 COLLEGE
    # =====================================================

    if (
        "college timing" in q
        or "college timings" in q
        or "college time" in q
        or "what time does college start" in q
        or "when does college start" in q
    ):

        return "🏫 College timings are 9:00 AM to 4:00 PM."


    if "library" in q:
        return "📚 Library timings are 8:00 AM to 6:00 PM."


    if "attendance" in q:
        return "✅ Students should maintain at least 75% attendance."


    if "placement" in q:
        return (
            "💼 The Placement Cell conducts internships "
            "and campus recruitment."
        )


    if "principal" in q:
        return "👨‍🏫 The Principal is Dr. XYZ."


    if "fee" in q or "fees" in q:
        return (
            "💰 Please contact the Accounts Office "
            "for the latest fee details."
        )


    if "canteen" in q:
        return "🍔 Canteen timings are 8:30 AM to 5:00 PM."


    if "holiday" in q:
        return "📅 Holiday information is announced by the college."


    # =====================================================
    # 🤖 ARTIFICIAL INTELLIGENCE
    # =====================================================

    if "artificial intelligence" in q or "ai" in words:

        # AI VS ML

        if any(x in q for x in [
            "difference",
            "different",
            "compare",
            "comparison"
        ]):

            return (
                "### 🤖 AI vs Machine Learning\n\n"
                "**Artificial Intelligence (AI)** is the broader field "
                "of creating systems that can perform tasks requiring "
                "human-like intelligence.\n\n"

                "**Machine Learning (ML)** is a branch of AI where "
                "computers learn patterns from data.\n\n"

                "### In simple words\n\n"
                "**AI = Broad concept**  \n"
                "**ML = One approach used within AI**"
            )


        # AI EXAMPLES

        if any(x in q for x in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications",
            "where"
        ]):

            return (
                "### 🤖 Applications of Artificial Intelligence\n\n"
                "AI is used in:\n\n"
                "- 🗣️ Voice assistants\n"
                "- 🤖 Chatbots\n"
                "- 👁️ Facial recognition\n"
                "- 🎬 Recommendation systems\n"
                "- 🚗 Self-driving technology\n"
                "- 🏥 Healthcare systems\n"
                "- 💳 Fraud detection\n"
                "- 🎮 Gaming\n\n"

                "**Example:** Netflix and YouTube use AI-based "
                "recommendation systems to suggest content to users."
            )


        # AI IMPORTANCE

        if any(x in q for x in [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages"
        ]):

            return (
                "### 🤖 Importance of Artificial Intelligence\n\n"
                "AI helps computer systems perform tasks that normally "
                "require human intelligence.\n\n"

                "### Benefits\n\n"
                "- ⚡ Automation of repetitive tasks\n"
                "- 📊 Faster data analysis\n"
                "- 🎯 Improved decision making\n"
                "- 🧠 Pattern recognition\n"
                "- ⏱️ Saves time\n"
                "- 🤖 Enables intelligent applications"
            )


        # DEFAULT AI ANSWER

        return (
            "### 🤖 Artificial Intelligence\n\n"
            "**Artificial Intelligence (AI)** is a branch of "
            "Computer Science that enables machines and computer "
            "systems to perform tasks that normally require "
            "human intelligence.\n\n"

            "AI can perform tasks such as:\n\n"
            "- 🧠 Learning\n"
            "- 🔍 Reasoning\n"
            "- 🧩 Problem solving\n"
            "- 🗣️ Understanding language\n"
            "- 👁️ Recognizing images\n"
            "- 📊 Making decisions\n\n"

            "### Example\n\n"
            "Virtual assistants, recommendation systems, facial "
            "recognition and chatbots are common applications of AI.\n\n"

            "**In simple words:** AI makes computers capable of "
            "performing tasks that normally require human intelligence."
        )


    # =====================================================
    # 📚 MACHINE LEARNING
    # =====================================================

    if (
        "machine learning" in q
        or q == "ml"
        or "what is ml" in q
        or "what does ml mean" in q
    ):

        if any(x in q for x in [
            "difference",
            "different",
            "compare",
            "comparison"
        ]):

            return (
                "### 📚 AI vs Machine Learning\n\n"
                "**AI** is the broader concept of making machines "
                "perform intelligent tasks.\n\n"

                "**ML** is a branch of AI where computers learn "
                "patterns from data.\n\n"

                "**AI = Broad field**  \n"
                "**ML = Technique used within AI**"
            )


        if any(x in q for x in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications"
        ]):

            return (
                "### 📚 Machine Learning Applications\n\n"
                "- 🎬 Movie recommendations\n"
                "- 📧 Spam detection\n"
                "- 💳 Fraud detection\n"
                "- 🏥 Disease prediction\n"
                "- 🛒 Product recommendations\n"
                "- 🎤 Speech recognition\n"
                "- 📈 Prediction systems"
            )


        if any(x in q for x in [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages"
        ]):

            return (
                "### 📚 Benefits of Machine Learning\n\n"
                "- 📊 Finds patterns in large datasets\n"
                "- ⚡ Automates prediction tasks\n"
                "- 🎯 Improves predictions with more data\n"
                "- 🤖 Supports intelligent applications\n"
                "- ⏱️ Reduces manual work"
            )


        return (
            "### 📚 Machine Learning\n\n"
            "Machine Learning is a branch of Artificial Intelligence "
            "in which computers learn patterns from data and use "
            "those patterns to make predictions or decisions.\n\n"

            "**In simple words:** Machine Learning allows computers "
            "to learn from data."
        )


    # =====================================================
    # 🧠 DEEP LEARNING
    # =====================================================

    if "deep learning" in q:

        if any(x in q for x in [
            "difference",
            "different",
            "compare",
            "comparison"
        ]):

            return (
                "### 🧠 Machine Learning vs Deep Learning\n\n"
                "**Machine Learning** uses algorithms to learn "
                "patterns from data.\n\n"

                "**Deep Learning** is a subset of Machine Learning "
                "that uses multi-layer neural networks.\n\n"

                "**AI → Machine Learning → Deep Learning**"
            )


        if any(x in q for x in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications"
        ]):

            return (
                "### 🧠 Deep Learning Applications\n\n"
                "- 👁️ Image recognition\n"
                "- 🗣️ Speech recognition\n"
                "- 🚗 Autonomous vehicles\n"
                "- 🤖 Generative AI\n"
                "- 📝 Natural Language Processing\n"
                "- 🎮 Game AI"
            )


        return (
            "### 🧠 Deep Learning\n\n"
            "Deep Learning is a subset of Machine Learning that "
            "uses neural networks with multiple layers.\n\n"

            "**In simple words:** Deep Learning uses multi-layer "
            "neural networks to learn from large amounts of data."
        )


    # =====================================================
    # 🐍 PYTHON
    # =====================================================

    if "python" in q:

        if any(x in q for x in [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages",
            "popular"
        ]):

            return (
                "### 🐍 Why is Python Popular?\n\n"
                "- ✅ Easy to learn\n"
                "- 📖 Simple syntax\n"
                "- 🤖 Widely used in AI and ML\n"
                "- 📊 Useful for Data Science\n"
                "- 🌐 Used in Web Development\n"
                "- ⚙️ Supports Automation\n"
                "- 📚 Has many libraries"
            )


        if any(x in q for x in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications"
        ]):

            return (
                "### 🐍 Python Applications\n\n"
                "- 🤖 Artificial Intelligence\n"
                "- 🧠 Machine Learning\n"
                "- 📊 Data Science\n"
                "- 🌐 Web Development\n"
                "- ⚙️ Automation\n"
                "- 🎮 Game Development\n"
                "- 📝 Scripting"
            )


        return (
            "### 🐍 Python\n\n"
            "Python is a high-level, general-purpose programming "
            "language known for its simple and readable syntax.\n\n"

            "It is widely used in AI, Machine Learning, Data Science, "
            "Automation and Web Development."
        )


    # =====================================================
    # ☕ JAVA
    # =====================================================

    if "java" in q:

        if any(x in q for x in [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages"
        ]):

            return (
                "### ☕ Advantages of Java\n\n"
                "- 🔄 Platform independent\n"
                "- 🔐 Secure\n"
                "- 🧩 Object-oriented\n"
                "- 💪 Robust\n"
                "- 📦 Large library ecosystem\n"
                "- 🏢 Widely used in enterprise applications"
            )


        if any(x in q for x in [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications"
        ]):

            return (
                "### ☕ Java Applications\n\n"
                "- 📱 Android applications\n"
                "- 🖥️ Desktop applications\n"
                "- 🏢 Enterprise software\n"
                "- 🌐 Web applications\n"
                "- ☁️ Backend systems"
            )


        return (
            "### ☕ Java\n\n"
            "Java is a high-level, object-oriented programming language.\n\n"
            "It is commonly used for desktop applications, Android "
            "applications, enterprise software and web applications."
        )


    # =====================================================
    # 🗄 SQL
    # =====================================================

    if "sql" in q:

        if any(x in q for x in [
            "example",
            "examples",
            "query",
            "queries"
        ]):

            return (
                "### 🗄️ SQL Example\n\n"
                "```sql\n"
                "SELECT * FROM students;\n"
                "```\n\n"
                "This query retrieves all records from the `students` table."
            )


        if any(x in q for x in [
            "why",
            "important",
            "importance",
            "used",
            "uses"
        ]):

            return (
                "### 🗄️ Why is SQL Used?\n\n"
                "- 📥 Insert data\n"
                "- 🔍 Retrieve data\n"
                "- ✏️ Update data\n"
                "- 🗑️ Delete data\n"
                "- 📊 Organize database information"
            )


        return (
            "### 🗄️ SQL\n\n"
            "SQL stands for **Structured Query Language**.\n\n"
            "It is used to communicate with and manage relational databases."
        )


    # =====================================================
    # 💾 DBMS
    # =====================================================

    if "dbms" in q:

        if any(x in q for x in [
            "advantage",
            "advantages",
            "benefit",
            "benefits"
        ]):

            return (
                "### 💾 Advantages of DBMS\n\n"
                "- 🔒 Data security\n"
                "- 📊 Better data organization\n"
                "- 🔄 Reduced data redundancy\n"
                "- 👥 Multi-user access\n"
                "- 💾 Data backup and recovery"
            )


        if any(x in q for x in [
            "example",
            "examples"
        ]):

            return (
                "### 💾 Examples of DBMS\n\n"
                "- MySQL\n"
                "- Oracle Database\n"
                "- PostgreSQL\n"
                "- Microsoft SQL Server\n"
                "- SQLite"
            )


        return (
            "### 💾 DBMS\n\n"
            "DBMS stands for **Database Management System**.\n\n"
            "It is software used to store, organize, manage and "
            "retrieve data from databases.\n\n"
            "**Example:** MySQL is a popular DBMS."
        )


    # =====================================================
    # 💻 OPERATING SYSTEM
    # =====================================================

    if (
        "operating system" in q
        or q == "os"
        or "what is os" in q
        or "what does os do" in q
        or "why do we need an os" in q
    ):

        if any(x in q for x in [
            "function",
            "functions",
            "does",
            "work",
            "works",
            "role",
            "need"
        ]):

            return (
                "### 💻 Functions of an Operating System\n\n"
                "- ⚙️ Process management\n"
                "- 💾 Memory management\n"
                "- 📁 File management\n"
                "- 🔌 Device management\n"
                "- 🔐 Security\n"
                "- 🖥️ User interface\n\n"

                "**In simple words:** The OS acts as a bridge between "
                "the user, applications and computer hardware."
            )


        if any(x in q for x in [
            "example",
            "examples",
            "types",
            "type"
        ]):

            return (
                "### 💻 Examples of Operating Systems\n\n"
                "- Windows\n"
                "- Linux\n"
                "- macOS\n"
                "- Android\n"
                "- iOS"
            )


        return (
            "### 💻 Operating System\n\n"
            "An Operating System is system software that manages "
            "computer hardware and software resources.\n\n"
            "**Examples:** Windows, Linux, macOS, Android and iOS."
        )


    # =====================================================
    # 📂 DATA STRUCTURES
    # =====================================================

    if (
        "data structure" in q
        or "data structures" in q
    ):

        if any(x in q for x in [
            "example",
            "examples",
            "types",
            "type"
        ]):

            return (
                "### 📂 Types of Data Structures\n\n"
                "- 📦 Array\n"
                "- 📚 Stack\n"
                "- 🚶 Queue\n"
                "- 🔗 Linked List\n"
                "- 🌳 Tree\n"
                "- 🕸️ Graph\n"
                "- 🔑 Hash Table"
            )


        if any(x in q for x in [
            "why",
            "important",
            "importance",
            "used",
            "uses"
        ]):

            return (
                "### 📂 Why are Data Structures Important?\n\n"
                "Data structures help organize and store data efficiently.\n\n"
                "They make operations such as searching, inserting, "
                "deleting and sorting data easier and more efficient."
            )


        return (
            "### 📂 Data Structure\n\n"
            "A Data Structure is a method of organizing and storing "
            "data so that it can be accessed and modified efficiently.\n\n"
            "Examples include Array, Stack, Queue, Linked List, "
            "Tree and Graph."
        )


    # =====================================================
    # ⚙️ ALGORITHM
    # =====================================================

    if "algorithm" in q:

        if any(x in q for x in [
            "example",
            "examples"
        ]):

            return (
                "### ⚙️ Algorithm Example\n\n"
                "To find the largest number in a list:\n\n"
                "1. Start with the first number.\n"
                "2. Compare it with the next number.\n"
                "3. Keep the larger number.\n"
                "4. Continue until all numbers are checked.\n"
                "5. The remaining number is the largest."
            )


        if any(x in q for x in [
            "characteristic",
            "characteristics",
            "property",
            "properties"
        ]):

            return (
                "### ⚙️ Characteristics of an Algorithm\n\n"
                "- Input\n"
                "- Output\n"
                "- Definiteness\n"
                "- Finiteness\n"
                "- Effectiveness"
            )


        return (
            "### ⚙️ Algorithm\n\n"
            "An algorithm is a step-by-step procedure used to solve "
            "a problem or perform a task.\n\n"
            "A good algorithm should be clear, finite and produce "
            "the required output."
        )


    # =====================================================
    # 🌐 HTML
    # =====================================================

    if "html" in q:

        return (
            "### 🌐 HTML\n\n"
            "HTML stands for **HyperText Markup Language**.\n\n"
            "It is used to structure content on web pages.\n\n"
            "HTML can define headings, paragraphs, images, links, "
            "tables and forms."
        )


    # =====================================================
    # 🎨 CSS
    # =====================================================

    if "css" in q:

        return (
            "### 🎨 CSS\n\n"
            "CSS stands for **Cascading Style Sheets**.\n\n"
            "It is used to control the appearance and layout of "
            "HTML web pages.\n\n"
            "CSS can change colors, fonts, spacing, layout and backgrounds."
        )


    # =====================================================
    # ⚡ JAVASCRIPT
    # =====================================================

    if "javascript" in q or "java script" in q:

        return (
            "### ⚡ JavaScript\n\n"
            "JavaScript is a programming language commonly used "
            "to make web pages interactive.\n\n"
            "It can be used for buttons, animations, form validation, "
            "dynamic content and interactive web applications."
        )


    # =====================================================
    # 🆘 HELP
    # =====================================================

    if (
        q == "help"
        or "what can you do" in q
        or "what else can i ask" in q
        or "features" in q
    ):

        return (
            "# 🤖 CampusMate AI\n\n"

            "### 👤 Sufiyaan\n\n"
            "- Who is Sufiyaan?\n"
            "- What are Sufiyaan's skills?\n"
            "- What projects has Sufiyaan built?\n\n"

            "### 🤖 CampusMate\n\n"
            "- What is CampusMate?\n"
            "- What does CampusMate do?\n"
            "- Who created CampusMate?\n"
            "- Explain the CampusMate AI project.\n\n"

            "### 🎓 College\n\n"
            "- College timings\n"
            "- Library\n"
            "- Attendance\n"
            "- Fees\n"
            "- Placement\n"
            "- Principal\n"
            "- Canteen\n"
            "- Holidays\n\n"

            "### 📚 Study\n\n"
            "- AI\n"
            "- Machine Learning\n"
            "- Deep Learning\n"
            "- Python\n"
            "- Java\n"
            "- SQL\n"
            "- DBMS\n"
            "- Operating System\n"
            "- Data Structures\n"
            "- Algorithms\n"
            "- HTML\n"
            "- CSS\n"
            "- JavaScript\n\n"

            "### 💡 Example Questions\n\n"
            "- Explain what AI is\n"
            "- Why is AI important?\n"
            "- Give me examples of AI\n"
            "- What is the difference between AI and ML?\n"
            "- Why is Python popular?\n"
            "- What does an Operating System do?\n"
            "- What are different data structures?\n"
            "- Give me an example of an algorithm"
        )


    # =====================================================
    # ❌ UNKNOWN
    # =====================================================

    return (
        "❌ I don't have that topic in my current knowledge base yet.\n\n"

        "Try asking me about:\n\n"
        "• CampusMate AI\n"
        "• Sufiyaan\n"
        "• College\n"
        "• Python\n"
        "• Java\n"
        "• AI / Machine Learning\n"
        "• SQL / DBMS\n"
        "• Operating Systems\n"
        "• Data Structures\n"
        "• Algorithms\n"
        "• Projects\n"
        "• Study topics\n\n"

        "Type **help** to see what I can do."
    )


# =========================================================
# PROCESS MESSAGE
# =========================================================

question = st.chat_input("Ask me anything...")


if question:

    st.session_state.messages.append(
        {
            "role": "user",
            "content": question
        }
    )

    with st.chat_message("user"):
        st.markdown(question)

    reply = get_reply(question)

    with st.chat_message("assistant"):
        st.markdown(reply)

    st.session_state.messages.append(
        {
            "role": "assistant",
            "content": reply
        }
    )
