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

st.caption("Built with ❤️ by Syed Sufiyaan")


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
        .replace(".", "")
        .split()
    )


    # =====================================================
    # 🤖 CAMPUSMATE AI PROJECT - DETAILED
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
        "campusmate project explanation",
        "explain your campusmate project",
        "explain his campusmate project"
    ]):

        return (
            "## 🤖 CampusMate AI — College Assistant & Study Buddy\n\n"

            "**CampusMate AI** is a Python and Streamlit-based college "
            "assistant and study-buddy chatbot created by **Syed Sufiyaan**.\n\n"

            "### 🎯 Objective\n\n"

            "The main goal of CampusMate AI is to provide students "
            "with quick and simple answers to common college, study, "
            "programming and Computer Science questions.\n\n"

            "### 🛠️ Technologies Used\n\n"

            "- 🐍 **Python** — Core programming language\n"
            "- 🎈 **Streamlit** — Used to build the web application\n\n"

            "### ⚙️ How It Works\n\n"

            "The user enters a question through the chat interface. "
            "CampusMate processes the question using programmed "
            "question patterns and keyword-based intent matching. "
            "It then selects an appropriate response from its "
            "knowledge base.\n\n"

            "### 📚 Knowledge Areas\n\n"

            "- 🎓 College information\n"
            "- 🤖 Artificial Intelligence\n"
            "- 🧠 Machine Learning\n"
            "- 🧠 Deep Learning\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄️ SQL and DBMS\n"
            "- 💻 Operating Systems\n"
            "- 📂 Data Structures\n"
            "- ⚙️ Algorithms\n"
            "- 🌐 HTML, CSS and JavaScript\n"
            "- 🎵 Project information\n\n"

            "### 💡 Features\n\n"

            "- Interactive chat interface\n"
            "- College information\n"
            "- Technical study assistance\n"
            "- Project explanations\n"
            "- Different natural question patterns\n"
            "- Chat history during the session\n"
            "- Public web application\n\n"

            "### 🚀 Deployment\n\n"

            "CampusMate AI is deployed using Streamlit Community Cloud.\n\n"

            "🌐 **Live Demo:** https://campusmatee.streamlit.app\n\n"

            "### 👨‍💻 Developer\n\n"

            "**Syed Sufiyaan**  \n"
            "Diploma in Computer Science  \n"
            "M.S. Ramaiah"
        )


    # =====================================================
    # 🤖 CAMPUSMATE PROJECT - SHORT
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

            "It is designed as a **College Assistant and Study Buddy**.\n\n"

            "The chatbot can provide information about college topics, "
            "Computer Science subjects, programming, AI/ML and projects.\n\n"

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
        or "what is your project" in q
    ):

        return (
            "### 🤖 CampusMate AI\n\n"

            "**CampusMate AI** is a College Assistant and Study Buddy "
            "created by **Syed Sufiyaan**.\n\n"

            "It is built using **Python and Streamlit**.\n\n"

            "It helps students with:\n\n"

            "- 🎓 College information\n"
            "- 🤖 Artificial Intelligence\n"
            "- 🧠 Machine Learning\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄️ SQL and DBMS\n"
            "- 💻 Operating Systems\n"
            "- 📂 Data Structures\n"
            "- ⚙️ Algorithms\n"
            "- 🌐 Web technologies\n"
            "- 📝 Study and exam topics\n\n"

            "🌐 **Live Demo:** https://campusmatee.streamlit.app"
        )


    # =====================================================
    # 👤 GENERAL SUFIYAAN PROFILE
    # =====================================================

    if any(x in q for x in [
        "who is sufiyaan",
        "who is sufiyan",
        "who is sufi",
        "tell me about sufiyaan",
        "tell me about sufiyan",
        "tell me about sufi",
        "about sufiyaan",
        "about sufiyan",
        "about sufi",
        "sufi profile",
        "sufiyaan profile"
    ]):

        return (
            "### 👨‍💻 Syed Sufiyaan\n\n"

            "**Syed Sufiyaan** is a Computer Science student "
            "currently pursuing a **Diploma in Computer Science** "
            "at **M.S. Ramaiah**.\n\n"

            "### 🎓 Education\n\n"

            "- 🎓 Course: Diploma in Computer Science\n"
            "- 🏫 College: M.S. Ramaiah\n"
            "- 📚 Current Year: 3rd Year / Final Year\n"
            "- 🎯 Expected Graduation: 2027\n"
            "- 👨‍🎓 Current Status: Student\n"
            "- 💻 Field: Computer Science\n"
            "- 📊 CGPA: 8.43\n\n"

            "### 🛠️ Technical Areas\n\n"

            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄️ SQL and MySQL\n"
            "- 🌐 HTML, CSS and JavaScript\n"
            "- 🤖 Artificial Intelligence\n"
            "- 🧠 Machine Learning\n"
            "- 🧠 Deep Learning fundamentals\n"
            "- 📂 Data Structures\n"
            "- ⚙️ Algorithms\n"
            "- 💻 Operating Systems\n"
            "- 🐧 Linux / Ubuntu\n"
            "- 🎈 Streamlit\n"
            "- 🔧 Git and GitHub\n\n"

            "### 🚀 Projects\n\n"

            "- 🤖 **CampusMate AI — College Assistant & Study Buddy**\n"
            "- 🎵 **Audio-Synchronized Lyrics Animation**\n\n"

            "He is interested in AI/ML, Python, software development "
            "and building practical projects."
        )


    # =====================================================
    # 🎓 EDUCATION / CURRENT STUDIES
    # =====================================================

    if any(x in q for x in [
        "currently pursuing",
        "currently studying",
        "what is he studying",
        "what does he study",
        "what has he studied",
        "what is sufiyaan studying",
        "what is sufiyan studying",
        "what course is he doing",
        "what course is sufiyaan doing",
        "what course does he take",
        "what degree is he pursuing",
        "what diploma is he pursuing",
        "what is his course",
        "educational background",
        "education background",
        "academic background",
        "academic qualification",
        "what is his education",
        "what is sufiyaan studying now",
        "what is he currently doing"
    ]):

        return (
            "### 🎓 Sufiyaan's Education\n\n"

            "**Syed Sufiyaan** is currently pursuing a "
            "**Diploma in Computer Science** at **M.S. Ramaiah**.\n\n"

            "- 📚 Current Year: 3rd Year / Final Year\n"
            "- 💻 Field: Computer Science\n"
            "- 🎯 Expected Graduation: 2027\n"
            "- 👨‍🎓 Current Status: Student\n\n"

            "He is currently completing his Diploma in Computer "
            "Science and works on practical programming and "
            "software projects alongside his studies."
        )


    # =====================================================
    # 🎓 QUALIFICATION
    # =====================================================

    if any(x in q for x in [
        "what qualifications does he have",
        "what qualification does he have",
        "what are his qualifications",
        "what is his qualification",
        "sufiyaan qualification",
        "sufiyan qualification",
        "sufi qualification",
        "qualification of sufiyaan",
        "qualification of sufiyan",
        "what is his educational qualification",
        "educational qualification of sufiyaan",
        "does he have a degree",
        "does he have a diploma",
        "is he a graduate",
        "has he graduated",
        "is sufiyaan graduated",
        "what qualification has he completed"
    ]):

        return (
            "### 🎓 Sufiyaan's Qualification\n\n"

            "Sufiyaan is currently a **student pursuing a Diploma "
            "in Computer Science** at **M.S. Ramaiah**.\n\n"

            "He is currently in his **3rd year / final year** "
            "and is expected to complete his Diploma in **2027**.\n\n"

            "Since he is still completing his diploma, he is "
            "currently a student rather than a diploma graduate."
        )


    # =====================================================
    # 🏫 COLLEGE
    # =====================================================

    if any(x in q for x in [
        "which college",
        "what college",
        "where does he study",
        "where is he studying",
        "where does sufiyaan study",
        "where does sufiyan study",
        "sufi college",
        "sufiyaan college",
        "college of sufiyaan",
        "college of sufiyan",
        "which institute",
        "what institute"
    ]):

        return (
            "### 🏫 Sufiyaan's College\n\n"
            "Sufiyaan is currently studying at **M.S. Ramaiah** "
            "in Bengaluru.\n\n"
            "He is pursuing a **Diploma in Computer Science**."
        )


    # =====================================================
    # 📚 YEAR / SEMESTER
    # =====================================================

    if any(x in q for x in [
        "what year is he in",
        "which year is he in",
        "what year does he study",
        "which year does he study",
        "what year is sufiyaan in",
        "which year is sufiyaan in",
        "what year is sufiyan in",
        "is he in final year",
        "is sufiyaan in final year",
        "is he a final year student",
        "what is his year"
    ]):

        return (
            "### 📚 Current Year\n\n"
            "Sufiyaan is currently in his **3rd Year / Final Year** "
            "of his Diploma in Computer Science."
        )


    # =====================================================
    # 🎯 GRADUATION
    # =====================================================

    if any(x in q for x in [
        "when will he graduate",
        "when does he graduate",
        "when is he graduating",
        "graduation year",
        "expected graduation",
        "when will sufiyaan graduate",
        "when will sufiyan graduate",
        "when does sufiyaan graduate",
        "when is sufiyaan graduating",
        "what year will he graduate"
    ]):

        return (
            "### 🎯 Expected Graduation\n\n"
            "Sufiyaan is expected to complete his Diploma in "
            "**2027**."
        )


    # =====================================================
    # 📊 CGPA / ACADEMIC PERFORMANCE
    # =====================================================

    if any(x in q for x in [
        "what is his cgpa",
        "what is sufiyaan cgpa",
        "what is sufiyan cgpa",
        "sufihaan cgpa",
        "sufiyaan academic score",
        "what is his academic score",
        "what is his percentage",
        "how much cgpa does he have",
        "what cgpa does he have"
    ]):

        return (
            "### 📊 Academic Performance\n\n"
            "Sufiyaan's reported CGPA is **8.43**."
        )


    # =====================================================
    # 🛠️ SKILLS / TECHNOLOGIES
    # =====================================================

    if any(x in q for x in [
        "sufiyaan skills",
        "sufiyan skills",
        "sufi skills",
        "what skills does sufiyaan have",
        "what skills does sufiyan have",
        "what are sufiyaan skills",
        "what are sufiyan skills",
        "what can sufiyaan do",
        "what can sufiyan do",
        "what technologies does sufiyaan know",
        "what technologies does sufiyan know",
        "what technology does he know",
        "what programming languages does he know",
        "what programming languages does sufiyaan know",
        "what technical skills does he have",
        "what are his technical skills",
        "tell me about his skills",
        "tell me about his skillset",
        "what is his skillset",
        "what tools does he use",
        "what technologies has he worked with",
        "what tech does he know"
    ]):

        return (
            "### 🛠️ Sufiyaan's Skills & Technical Areas\n\n"

            "### 💻 Programming\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄️ SQL\n\n"

            "### 🌐 Web Development\n"
            "- HTML\n"
            "- CSS\n"
            "- JavaScript\n"
            "- 🎈 Streamlit\n\n"

            "### 🤖 AI & Machine Learning\n"
            "- Artificial Intelligence fundamentals\n"
            "- Machine Learning fundamentals\n"
            "- Deep Learning fundamentals\n"
            "- Python-based ML projects\n"
            "- Data analysis and visualization basics\n\n"

            "### 🗄️ Databases\n"
            "- MySQL\n"
            "- SQL\n"
            "- Database Management Systems\n\n"

            "### 📚 Computer Science\n"
            "- Data Structures\n"
            "- Algorithms\n"
            "- Operating Systems\n"
            "- Linux / Ubuntu\n"
            "- Software Engineering\n\n"

            "### 🔧 Tools & Platforms\n"
            "- PyCharm\n"
            "- Visual Studio Code\n"
            "- Jupyter Notebook\n"
            "- Google Colab\n"
            "- Git\n"
            "- GitHub\n\n"

            "These are technologies and areas Sufiyaan has worked "
            "with through coursework, practical exercises and "
            "personal projects."
        )


    # =====================================================
    # 🐍 PROGRAMMING LANGUAGE QUESTIONS
    # =====================================================

    if any(x in q for x in [
        "what programming language does he know",
        "what languages does he know",
        "which programming languages does he know",
        "what coding languages does he know",
        "what language does sufiyaan know",
        "what language does sufiyan know"
    ]):

        return (
            "### 💻 Programming Languages\n\n"
            "Sufiyaan has worked with:\n\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄️ SQL\n\n"
            "He has mainly focused on Python for practical projects "
            "and AI/ML-related work."
        )


    # =====================================================
    # 🎯 CAREER / INTERESTS
    # =====================================================

    if any(x in q for x in [
        "what is his career goal",
        "what are his career goals",
        "what does he want to become",
        "what does sufiyaan want to become",
        "what does sufiyan want to become",
        "career goal of sufiyaan",
        "career goal of sufiyan",
        "what is sufiyaan interested in",
        "what is sufiyan interested in",
        "what are his interests",
        "what field does he want to work in",
        "what field is he interested in"
    ]):

        return (
            "### 🎯 Career Interests\n\n"
            "Sufiyaan is interested in **AI/ML, Python, software "
            "development and practical technology projects**.\n\n"

            "His career goal is oriented toward **AI/ML and "
            "software development**."
        )


    # =====================================================
    # 🚀 PROJECTS
    # =====================================================

    if any(x in q for x in [
        "what projects has he built",
        "what projects has sufiyaan built",
        "what projects has sufiyan built",
        "what projects did he make",
        "what projects has he made",
        "tell me about his projects",
        "tell me his projects",
        "show me his projects",
        "what are his projects",
        "sufiyaan projects",
        "sufiyan projects",
        "projects of sufiyaan",
        "projects of sufiyan"
    ]):

        return (
            "### 🚀 Sufiyaan's Projects\n\n"

            "### 🤖 CampusMate AI\n"
            "A Python and Streamlit-based College Assistant and "
            "Study Buddy chatbot.\n\n"

            "### 🎵 Audio-Synchronized Lyrics Animation\n"
            "A Python project that plays audio while displaying "
            "synchronized lyrics using timing logic.\n\n"

            "These projects demonstrate practical programming, "
            "problem-solving and application development."
        )


    # =====================================================
    # 🎵 LYRICS PROJECT
    # =====================================================

    if any(x in q for x in [
        "lyrics project",
        "lyrics synchronization",
        "audio synchronized lyrics",
        "audio lyrics project",
        "lyrics animation",
        "explain lyrics project",
        "tell me about lyrics project",
        "how does lyrics project work"
    ]):

        return (
            "### 🎵 Audio-Synchronized Lyrics Animation\n\n"

            "This is a Python project that plays an MP3 audio file "
            "while displaying synchronized lyrics.\n\n"

            "### Features\n\n"
            "- 🎵 MP3 audio playback\n"
            "- 📝 Synchronized lyrics\n"
            "- ⏱️ Timestamp-based timing\n"
            "- 🔤 Character-by-character animation\n"
            "- 🎨 Terminal output effects\n"
            "- ✅ Lyric/timestamp validation\n\n"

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


    if q in [
        "bye",
        "goodbye",
        "see you",
        "see ya"
    ]:

        return "👋 Goodbye! Have a nice day."


    # =====================================================
    # 🎓 COLLEGE INFORMATION
    # =====================================================

    if any(x in q for x in [
        "college timing",
        "college timings",
        "college time",
        "what time does college start",
        "when does college start"
    ]):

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
        return (
            "👨‍🏫 The current information in my knowledge base "
            "lists the Principal as Dr. XYZ."
        )


    if "fee" in q or "fees" in q:
        return (
            "💰 Please contact the Accounts Office for the "
            "latest fee details."
        )


    if "canteen" in q:
        return "🍔 Canteen timings are 8:30 AM to 5:00 PM."


    if "holiday" in q:
        return (
            "📅 Holiday information is announced by the college."
        )


    # =====================================================
    # 🤖 ARTIFICIAL INTELLIGENCE
    # =====================================================

    if "artificial intelligence" in q or "ai" in words:

        if any(x in q for x in [
            "difference",
            "different",
            "compare",
            "comparison"
        ]):

            return (
                "### 🤖 AI vs Machine Learning\n\n"

                "**Artificial Intelligence (AI)** is the broader "
                "field of creating systems that can perform "
                "tasks requiring human-like intelligence.\n\n"

                "**Machine Learning (ML)** is a branch of AI where "
                "computers learn patterns from data.\n\n"

                "**AI = Broad concept**\n\n"
                "**ML = One approach used within AI**"
            )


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
                "recommendation systems to suggest content."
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
                "### 🤖 Importance of Artificial Intelligence\n\n"

                "AI helps computer systems perform tasks that "
                "normally require human intelligence.\n\n"

                "### Benefits\n\n"
                "- ⚡ Automation\n"
                "- 📊 Faster data analysis\n"
                "- 🎯 Decision support\n"
                "- 🧠 Pattern recognition\n"
                "- ⏱️ Saves time\n"
                "- 🤖 Intelligent applications"
            )


        return (
            "### 🤖 Artificial Intelligence\n\n"

            "Artificial Intelligence (AI) is a branch of "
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

                "**AI = Broad field**\n"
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
                "- 📊 Finds patterns in data\n"
                "- ⚡ Automates prediction tasks\n"
                "- 🎯 Improves predictions with data\n"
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

            "It is widely used in Artificial Intelligence, "
            "Machine Learning, Data Science, Automation and "
            "Web Development."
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
            "Java is a high-level, object-oriented programming "
            "language commonly used for desktop, Android, web "
            "and enterprise applications."
        )


    # =====================================================
    # 🗄️ SQL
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
                "This query retrieves all records from the "
                "`students` table."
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
            "It is used to communicate with and manage "
            "relational databases."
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

                "**In simple words:** The OS acts as a bridge "
                "between the user, applications and hardware."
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
    # ⚙️ ALGORITHMS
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
            "An algorithm is a step-by-step procedure used to "
            "solve a problem or perform a task.\n\n"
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
        or "how can you help me" in q
    ):

        return (
            "# 🤖 CampusMate AI\n\n"

            "### 👤 Sufiyaan\n\n"
            "- Who is Sufiyaan?\n"
            "- Tell me about Sufiyaan\n"
            "- What is he studying?\n"
            "- What is his qualification?\n"
            "- Which college does he attend?\n"
            "- What year is he in?\n"
            "- When will he graduate?\n"
            "- What is his CGPA?\n"
            "- What are his skills?\n"
            "- What technologies does he know?\n"
            "- What programming languages does he know?\n"
            "- What are his projects?\n"
            "- What is his career goal?\n\n"

            "### 🤖 CampusMate\n\n"
            "- What is CampusMate?\n"
            "- What does CampusMate do?\n"
            "- Who created CampusMate?\n"
            "- Explain the CampusMate AI project.\n"
            "- How does CampusMate work?\n\n"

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
            "- JavaScript"
        )


    # =====================================================
    # 🔄 USEFUL FALLBACK
    # =====================================================

    return (
        "🤖 **CampusMate AI**\n\n"

        "I can help you with questions about **Sufiyaan, his "
        "education, skills, projects, CampusMate AI, college "
        "information and Computer Science topics.**\n\n"

        "Try asking something like:\n\n"

        "- 🎓 What is Sufiyaan currently studying?\n"
        "- 📚 What qualification does he have?\n"
        "- 🏫 Which college does he attend?\n"
        "- 📊 What is his CGPA?\n"
        "- 🛠️ What skills does he have?\n"
        "- 💻 What technologies does he know?\n"
        "- 🚀 What projects has he built?\n"
        "- 🎯 What is his career goal?\n"
        "- 🤖 What is CampusMate AI?\n"
        "- 🧠 Explain Machine Learning\n"
        "- 🐍 Why is Python popular?\n"
        "- 💻 What does an Operating System do?\n\n"

        "You can also type **help** to see the available topics."
    )


# =========================================================
# CHAT INPUT
# =========================================================

question = st.chat_input("Ask me anything...")


# =========================================================
# PROCESS QUESTION
# =========================================================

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
