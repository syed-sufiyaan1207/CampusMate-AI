import re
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
st.markdown("**Built by Syed Sufiyaan** • Diploma in Computer Science")


# =========================================================
# CHAT HISTORY
# =========================================================

if "messages" not in st.session_state:
    st.session_state.messages = []


for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])


# =========================================================
# TEXT NORMALIZATION
# =========================================================

def normalize(text):
    text = text.lower().strip()

    replacements = {
        "sufiyaan's": "sufiyaan",
        "sufiyan's": "sufiyan",
        "sufi's": "sufi",
        "campus mate": "campusmate",
        "machine-learning": "machine learning",
        "deep-learning": "deep learning",
        "artificial-intelligence": "artificial intelligence",
        "computer-science": "computer science",
        "my sql": "mysql",
        "visual studio code": "vscode",
        "vs code": "vscode",
    }

    for old, new in replacements.items():
        text = text.replace(old, new)

    text = re.sub(r"[^a-z0-9+#./\s-]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()

    return text


def has_any(text, phrases):
    return any(phrase in text for phrase in phrases)


def has_word(text, word):
    return re.search(r"\b" + re.escape(word) + r"\b", text) is not None


# =========================================================
# RESPONSE FUNCTION
# =========================================================

def get_reply(question):

    q = normalize(question)

    # =====================================================
    # 👋 GREETINGS / BASIC CHAT
    # =====================================================

    if q in {
        "hi",
        "hello",
        "hey",
        "hii",
        "hiii",
        "hello campusmate",
        "hi campusmate",
        "hey campusmate",
    }:
        return "👋 Hello! I am CampusMate AI. How can I help you today?"

    if has_any(q, [
        "how are you",
        "how r you",
        "how are u",
    ]):
        return "😊 I'm doing great! Thanks for asking."

    if has_any(q, [
        "who are you",
        "what are you",
        "introduce yourself",
    ]):
        return (
            "🤖 I'm **CampusMate AI**, a College Assistant and Study "
            "Buddy built by **Syed Sufiyaan** using Python and Streamlit."
        )

    if q in {
        "bye",
        "goodbye",
        "see you",
        "see ya",
    }:
        return "👋 Goodbye! Have a nice day."

    if has_any(q, [
        "thank you",
        "thanks",
        "thank u",
        "thx",
    ]):
        return "😊 You're welcome!"

    # =====================================================
    # 👨‍💻 SUFIYAAN - GENERAL PROFILE
    # =====================================================

    if has_any(q, [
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
        "sufiyaan profile",
        "sufiyan profile",
    ]):
        return (
            "### 👨‍💻 Syed Sufiyaan\n\n"
            "**Syed Sufiyaan** is a Computer Science student currently "
            "pursuing a **Diploma in Computer Science** at **M.S. Ramaiah**.\n\n"

            "### 🎓 Education\n"
            "- 🎓 Diploma in Computer Science\n"
            "- 🏫 M.S. Ramaiah\n"
            "- 📚 3rd Year / Final Year\n"
            "- 🎯 Expected Graduation: 2027\n"
            "- 👨‍🎓 Current Status: Student\n"
            "- 📊 Reported CGPA: 8.43\n\n"

            "### 🛠️ Technical Areas\n"
            "- 🐍 Python\n"
            "- ☕ Java\n"
            "- 🗄️ SQL / MySQL\n"
            "- 🌐 HTML, CSS and JavaScript\n"
            "- 🤖 AI / Machine Learning fundamentals\n"
            "- 🧠 Deep Learning fundamentals\n"
            "- 📂 Data Structures and Algorithms\n"
            "- 💻 Operating Systems and Linux / Ubuntu\n"
            "- 🎈 Streamlit\n"
            "- 🔧 Git and GitHub\n"
            "- 🛠️ PyCharm, VS Code, Jupyter Notebook and Google Colab\n\n"

            "### 🚀 Projects\n"
            "- 🤖 **CampusMate AI**\n"
            "- 🎵 **Audio-Synchronized Lyrics Animation**\n\n"

            "He is interested in AI/ML, Python, software development "
            "and building practical projects."
        )

    # =====================================================
    # 🎓 QUALIFICATION
    # =====================================================

    qualification_terms = [
        "qualification",
        "qualifications",
        "qualified",
        "educational qualification",
        "academic qualification",
        "does he have a degree",
        "does he have a diploma",
        "is he a graduate",
        "has he graduated",
        "graduated yet",
        "degree holder",
    ]

    if has_any(q, qualification_terms):
        return (
            "### 🎓 Sufiyaan's Qualification\n\n"
            "Sufiyaan is currently a **student pursuing a Diploma in "
            "Computer Science** at **M.S. Ramaiah**.\n\n"

            "- 📚 Current Year: 3rd Year / Final Year\n"
            "- 💻 Field: Computer Science\n"
            "- 🎯 Expected Graduation: 2027\n"
            "- 👨‍🎓 Current Status: Student\n\n"

            "He is **still completing his diploma**, so he is not being "
            "described as a diploma graduate yet."
        )

    # =====================================================
    # 🎓 EDUCATION / CURRENT STUDIES
    # =====================================================

    education_terms = [
        "education",
        "educational background",
        "academic background",
        "currently studying",
        "currently pursuing",
        "studying now",
        "study now",
        "what is he studying",
        "what does he study",
        "what has he studied",
        "what is his course",
        "what course",
        "which course",
        "course is he doing",
        "course does he do",
        "what is he pursuing",
        "what does he pursue",
        "degree is he pursuing",
        "diploma is he pursuing",
        "what is his degree",
        "what is his diploma",
        "what did he study",
        "what field does he study",
        "what field is he studying",
        "what is his academic",
        "what is he currently doing",
    ]

    if has_any(q, education_terms):
        return (
            "### 🎓 Sufiyaan's Education\n\n"
            "Sufiyaan is currently pursuing a **Diploma in Computer "
            "Science** at **M.S. Ramaiah**.\n\n"

            "- 📚 Current Year: 3rd Year / Final Year\n"
            "- 💻 Field: Computer Science\n"
            "- 🎯 Expected Graduation: 2027\n"
            "- 👨‍🎓 Current Status: Student\n\n"

            "He is currently completing his Diploma in Computer "
            "Science and works on practical programming and "
            "software projects alongside his studies."
        )

    # =====================================================
    # 🏫 COLLEGE
    # =====================================================

    if has_any(q, [
        "which college",
        "what college",
        "where does he study",
        "where is he studying",
        "where does sufiyaan study",
        "where does sufiyan study",
        "sufi college",
        "sufiyaan college",
        "sufiyan college",
        "which institute",
        "what institute",
    ]):
        return (
            "### 🏫 College\n\n"
            "Sufiyaan is currently studying at **M.S. Ramaiah** "
            "and is pursuing a **Diploma in Computer Science**."
        )

    # =====================================================
    # 📚 YEAR
    # =====================================================

    if has_any(q, [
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
        "what is his year",
        "current year",
        "third year",
        "3rd year",
    ]):
        return (
            "### 📚 Current Year\n\n"
            "Sufiyaan is currently in his **3rd Year / Final Year** "
            "of the Diploma in Computer Science."
        )

    # =====================================================
    # 🎯 GRADUATION
    # =====================================================

    if has_any(q, [
        "when will he graduate",
        "when does he graduate",
        "when is he graduating",
        "graduation year",
        "expected graduation",
        "when will sufiyaan graduate",
        "when will sufiyan graduate",
        "what year will he graduate",
        "graduating year",
    ]):
        return (
            "### 🎯 Expected Graduation\n\n"
            "Sufiyaan is expected to complete his Diploma in "
            "**2027**."
        )

    # =====================================================
    # 📊 CGPA
    # =====================================================

    if has_any(q, [
        "cgpa",
        "academic score",
        "academic performance",
        "gpa",
    ]):
        return (
            "### 📊 Academic Performance\n\n"
            "Sufiyaan's reported CGPA is **8.43**."
        )

    # =====================================================
    # 🛠️ SKILLS / TECHNOLOGIES
    # =====================================================

    skill_terms = [
        "skills",
        "skillset",
        "technical skills",
        "technical abilities",
        "what can he do",
        "what can sufiyaan do",
        "what can sufiyan do",
        "technologies",
        "technology",
        "tech stack",
        "tech skills",
        "programming languages",
        "coding languages",
        "languages does he know",
        "what does he know",
        "what has he worked with",
        "what tools does he use",
        "tools does he know",
        "software does he use",
        "developer skills",
    ]

    if has_any(q, skill_terms):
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

            "### 🤖 AI / ML\n"
            "- Artificial Intelligence fundamentals\n"
            "- Machine Learning fundamentals\n"
            "- Deep Learning fundamentals\n"
            "- Python-based ML work\n"
            "- Data analysis and visualization basics\n\n"

            "### 🗄️ Databases\n"
            "- MySQL\n"
            "- SQL\n"
            "- DBMS\n\n"

            "### 📚 Computer Science\n"
            "- Data Structures\n"
            "- Algorithms\n"
            "- Operating Systems\n"
            "- Linux / Ubuntu\n"
            "- Software Engineering\n\n"

            "### 🔧 Tools\n"
            "- PyCharm\n"
            "- Visual Studio Code\n"
            "- Jupyter Notebook\n"
            "- Google Colab\n"
            "- Git\n"
            "- GitHub\n\n"

            "These are technologies and areas Sufiyaan has worked with "
            "through coursework, practical exercises and projects."
        )

    # =====================================================
    # 💻 SPECIFIC TECHNOLOGY QUESTIONS
    # =====================================================

    if has_any(q, [
        "does he know python",
        "does sufiyaan know python",
        "does sufiyan know python",
        "can he code in python",
        "does he know java",
        "does he know sql",
        "does he know html",
        "does he know css",
        "does he know javascript",
        "does he know mysql",
    ]):
        technologies = []

        if "python" in q:
            technologies.append("🐍 Python")

        if "java" in q:
            technologies.append("☕ Java")

        if "sql" in q or "mysql" in q:
            technologies.append("🗄️ SQL / MySQL")

        if "html" in q:
            technologies.append("🌐 HTML")

        if "css" in q:
            technologies.append("🎨 CSS")

        if "javascript" in q:
            technologies.append("⚡ JavaScript")

        if technologies:
            return (
                "### 🛠️ Sufiyaan & Technology\n\n"
                "Yes — he has worked with:\n\n"
                + "\n".join("- " + item for item in technologies)
            )

    # =====================================================
    # 🎯 CAREER / INTERESTS
    # =====================================================

    if has_any(q, [
        "career goal",
        "career goals",
        "career",
        "what does he want",
        "what does he want to become",
        "what does he want to do",
        "future goal",
        "future plans",
        "career plan",
        "what is he interested in",
        "what are his interests",
        "what field is he interested in",
        "what field does he want",
        "professional goal",
        "dream career",
    ]):
        return (
            "### 🎯 Career Interests\n\n"
            "Sufiyaan is interested in **AI/ML, Python, software "
            "development and practical technology projects**.\n\n"

            "His career direction is toward **AI/ML and software "
            "development**."
        )

    # =====================================================
    # 🚀 PROJECTS
    # =====================================================

    if has_any(q, [
        "projects",
        "project",
        "what has he built",
        "what did he build",
        "what has he made",
        "what did he make",
        "what projects has he built",
        "tell me about his projects",
        "show me his projects",
        "his projects",
        "sufi projects",
        "sufiyaan projects",
        "sufiyan projects",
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

    if has_any(q, [
        "lyrics project",
        "lyrics synchronization",
        "audio synchronized lyrics",
        "audio lyrics project",
        "lyrics animation",
        "lyrics project work",
        "explain lyrics project",
        "tell me about lyrics project",
        "how does lyrics project work",
    ]):
        return (
            "### 🎵 Audio-Synchronized Lyrics Animation\n\n"

            "This is a Python project that plays an MP3 audio file "
            "while displaying synchronized lyrics.\n\n"

            "### Features\n"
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
    # 🤖 CAMPUSMATE AI
    # =====================================================

    if "campusmate" in q:

        if has_any(q, [
            "who made",
            "who created",
            "creator",
            "built by",
            "made by",
            "created by",
        ]):
            return (
                "### 👨‍💻 CampusMate AI\n\n"
                "CampusMate AI was **built by Syed Sufiyaan** "
                "using **Python and Streamlit**."
            )

        if has_any(q, [
            "how does",
            "how is",
            "how was",
            "work",
            "works",
            "made",
            "built",
            "technology",
            "technologies",
        ]):
            return (
                "### ⚙️ How CampusMate AI Works\n\n"
                "CampusMate AI is built with **Python and Streamlit**.\n\n"

                "It receives a user's question, normalizes the text, "
                "matches it against different question patterns and "
                "returns a relevant response from its programmed "
                "knowledge base.\n\n"

                "It also maintains chat history during the session."
            )

        if has_any(q, [
            "features",
            "feature",
            "can it do",
            "what can it do",
            "purpose",
            "objective",
            "goal",
            "why was it made",
        ]):
            return (
                "### 🤖 CampusMate AI Features\n\n"
                "- 🎓 College information\n"
                "- 📚 Study assistance\n"
                "- 🤖 AI / ML explanations\n"
                "- 🐍 Programming topics\n"
                "- 👨‍💻 Sufiyaan's profile information\n"
                "- 🚀 Project explanations\n"
                "- 💬 Interactive chat\n"
                "- 🧠 Natural question variations"
            )

        return (
            "### 🤖 CampusMate AI\n\n"
            "CampusMate AI is a **College Assistant and Study Buddy** "
            "built by **Syed Sufiyaan** using Python and Streamlit.\n\n"

            "It answers questions about college, Computer Science, "
            "programming, AI/ML, Sufiyaan's profile and projects.\n\n"

            "🌐 **Live Demo:** https://campusmatee.streamlit.app"
        )

    # =====================================================
    # 🎓 COLLEGE INFORMATION
    # =====================================================

    if has_any(q, [
        "college timing",
        "college timings",
        "college time",
        "what time does college start",
        "when does college start",
        "when does college end",
        "college hours",
    ]):
        return "🏫 College timings are 9:00 AM to 4:00 PM."

    if has_any(q, [
        "library",
        "library timing",
        "library timings",
    ]):
        return "📚 Library timings are 8:00 AM to 6:00 PM."

    if "attendance" in q:
        return "✅ Students should maintain at least 75% attendance."

    if "placement" in q:
        return (
            "💼 The Placement Cell conducts internships and "
            "campus recruitment."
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
        return "📅 Holiday information is announced by the college."

    # =====================================================
    # 🤖 ARTIFICIAL INTELLIGENCE
    # =====================================================

    if has_word(q, "ai") or "artificial intelligence" in q:

        if has_any(q, [
            "difference",
            "different",
            "compare",
            "comparison",
            "vs",
            "versus",
        ]) and has_any(q, [
            "ml",
            "machine learning",
        ]):
            return (
                "### 🤖 AI vs Machine Learning\n\n"

                "**Artificial Intelligence (AI)** is the broader "
                "field of creating systems capable of intelligent tasks.\n\n"

                "**Machine Learning (ML)** is a branch of AI where "
                "systems learn patterns from data.\n\n"

                "**AI = Broad field**  \n"
                "**ML = One approach within AI**"
            )

        if has_any(q, [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications",
            "where",
        ]):
            return (
                "### 🤖 Applications of AI\n\n"
                "- 🗣️ Voice assistants\n"
                "- 🤖 Chatbots\n"
                "- 👁️ Facial recognition\n"
                "- 🎬 Recommendation systems\n"
                "- 🚗 Autonomous driving technology\n"
                "- 🏥 Healthcare systems\n"
                "- 💳 Fraud detection\n"
                "- 🎮 Gaming"
            )

        if has_any(q, [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages",
        ]):
            return (
                "### 🤖 Why is AI Important?\n\n"
                "AI can automate tasks, analyze large amounts of data, "
                "recognize patterns, support decision-making and power "
                "intelligent applications."
            )

        return (
            "### 🤖 Artificial Intelligence\n\n"
            "Artificial Intelligence is a branch of Computer Science "
            "that enables machines and computer systems to perform "
            "tasks that normally require human intelligence.\n\n"

            "Examples include learning, reasoning, problem solving, "
            "language understanding, image recognition and "
            "decision-making."
        )

    # =====================================================
    # 📚 MACHINE LEARNING
    # =====================================================

    if (
        "machine learning" in q
        or q == "ml"
        or "what is ml" in q
    ):

        if has_any(q, [
            "difference",
            "different",
            "compare",
            "comparison",
            "vs",
            "versus",
        ]) and has_word(q, "ai"):
            return (
                "### 📚 AI vs Machine Learning\n\n"
                "**AI** is the broader field of intelligent "
                "computer systems.\n\n"
                "**Machine Learning** is a branch of AI that learns "
                "patterns from data."
            )

        if has_any(q, [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications",
        ]):
            return (
                "### 📚 Machine Learning Applications\n\n"
                "- 🎬 Recommendation systems\n"
                "- 📧 Spam detection\n"
                "- 💳 Fraud detection\n"
                "- 🏥 Prediction systems\n"
                "- 🛒 Product recommendations\n"
                "- 🎤 Speech recognition"
            )

        if has_any(q, [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages",
        ]):
            return (
                "### 📚 Benefits of Machine Learning\n\n"
                "- 📊 Finds patterns in data\n"
                "- ⚡ Automates prediction tasks\n"
                "- 🎯 Supports data-driven decisions\n"
                "- 🤖 Enables intelligent applications"
            )

        return (
            "### 📚 Machine Learning\n\n"
            "Machine Learning is a branch of Artificial Intelligence "
            "where computers learn patterns from data and use those "
            "patterns to make predictions or decisions."
        )

    # =====================================================
    # 🧠 DEEP LEARNING
    # =====================================================

    if "deep learning" in q:

        if has_any(q, [
            "difference",
            "different",
            "compare",
            "comparison",
        ]):
            return (
                "### 🧠 Machine Learning vs Deep Learning\n\n"
                "Machine Learning uses algorithms to learn patterns "
                "from data.\n\n"
                "Deep Learning is a subset of Machine Learning that "
                "uses neural networks with multiple layers.\n\n"
                "**AI → Machine Learning → Deep Learning**"
            )

        if has_any(q, [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications",
        ]):
            return (
                "### 🧠 Deep Learning Applications\n\n"
                "- 👁️ Image recognition\n"
                "- 🗣️ Speech recognition\n"
                "- 🚗 Autonomous systems\n"
                "- 🤖 Generative AI\n"
                "- 📝 Natural Language Processing"
            )

        return (
            "### 🧠 Deep Learning\n\n"
            "Deep Learning is a subset of Machine Learning that "
            "uses neural networks with multiple layers to learn "
            "complex patterns from data."
        )

    # =====================================================
    # 🐍 PYTHON
    # =====================================================

    if "python" in q:

        if has_any(q, [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages",
            "popular",
        ]):
            return (
                "### 🐍 Why is Python Popular?\n\n"
                "- ✅ Easy to learn\n"
                "- 📖 Readable syntax\n"
                "- 🤖 Strong AI/ML ecosystem\n"
                "- 📊 Useful for Data Science\n"
                "- ⚙️ Great for automation\n"
                "- 🌐 Used in web development\n"
                "- 📚 Large library ecosystem"
            )

        if has_any(q, [
            "example",
            "examples",
            "used",
            "uses",
            "application",
            "applications",
        ]):
            return (
                "### 🐍 Python Applications\n\n"
                "- 🤖 Artificial Intelligence\n"
                "- 🧠 Machine Learning\n"
                "- 📊 Data Science\n"
                "- 🌐 Web Development\n"
                "- ⚙️ Automation\n"
                "- 🎮 Game Development"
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

    if "java" in q and "javascript" not in q:

        if has_any(q, [
            "why",
            "important",
            "importance",
            "benefit",
            "benefits",
            "advantage",
            "advantages",
        ]):
            return (
                "### ☕ Advantages of Java\n\n"
                "- 🔄 Platform independent\n"
                "- 🔐 Secure\n"
                "- 🧩 Object-oriented\n"
                "- 💪 Robust\n"
                "- 🏢 Used in enterprise software"
            )

        return (
            "### ☕ Java\n\n"
            "Java is a high-level, object-oriented programming "
            "language commonly used for desktop, Android, web and "
            "enterprise applications."
        )

    # =====================================================
    # 🗄️ SQL
    # =====================================================

    if "sql" in q:

        if has_any(q, [
            "query",
            "queries",
            "example",
            "examples",
        ]):
            return (
                "### 🗄️ SQL Example\n\n"
                "```sql\n"
                "SELECT * FROM students;\n"
                "```\n\n"
                "This query retrieves all records from the "
                "`students` table."
            )

        if has_any(q, [
            "why",
            "important",
            "importance",
            "used",
            "uses",
        ]):
            return (
                "### 🗄️ Why is SQL Used?\n\n"
                "- 📥 Insert data\n"
                "- 🔍 Retrieve data\n"
                "- ✏️ Update data\n"
                "- 🗑️ Delete data\n"
                "- 📊 Manage relational data"
            )

        return (
            "### 🗄️ SQL\n\n"
            "SQL stands for **Structured Query Language**.\n\n"
            "It is used to create, retrieve, update and manage "
            "data in relational databases."
        )

    # =====================================================
    # 💾 DBMS
    # =====================================================

    if "dbms" in q:

        if has_any(q, [
            "advantage",
            "advantages",
            "benefit",
            "benefits",
        ]):
            return (
                "### 💾 Advantages of DBMS\n\n"
                "- 🔒 Data security\n"
                "- 📊 Better organization\n"
                "- 🔄 Reduced redundancy\n"
                "- 👥 Multi-user access\n"
                "- 💾 Backup and recovery"
            )

        if has_any(q, [
            "example",
            "examples",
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
            "retrieve data from databases."
        )

    # =====================================================
    # 💻 OPERATING SYSTEM
    # =====================================================

    if (
        "operating system" in q
        or q == "os"
        or "what is os" in q
    ):

        if has_any(q, [
            "function",
            "functions",
            "does",
            "work",
            "works",
            "role",
            "need",
            "purpose",
        ]):
            return (
                "### 💻 Functions of an Operating System\n\n"
                "- ⚙️ Process management\n"
                "- 💾 Memory management\n"
                "- 📁 File management\n"
                "- 🔌 Device management\n"
                "- 🔐 Security\n"
                "- 🖥️ User interface\n\n"
                "The OS acts as a bridge between the user, applications "
                "and computer hardware."
            )

        if has_any(q, [
            "example",
            "examples",
            "types",
            "type",
        ]):
            return (
                "### 💻 Operating System Examples\n\n"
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
            "Examples include Windows, Linux, macOS, Android and iOS."
        )

    # =====================================================
    # 📂 DATA STRUCTURES
    # =====================================================

    if "data structure" in q or "data structures" in q:

        if has_any(q, [
            "example",
            "examples",
            "types",
            "type",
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

        if has_any(q, [
            "why",
            "important",
            "importance",
            "used",
            "uses",
        ]):
            return (
                "### 📂 Why are Data Structures Important?\n\n"
                "They organize and store data efficiently and make "
                "operations such as searching, insertion, deletion "
                "and sorting easier."
            )

        return (
            "### 📂 Data Structure\n\n"
            "A Data Structure is a method of organizing and storing "
            "data so it can be accessed and modified efficiently.\n\n"
            "Examples include Array, Stack, Queue, Linked List, "
            "Tree and Graph."
        )

    # =====================================================
    # ⚙️ ALGORITHMS
    # =====================================================

    if "algorithm" in q:

        if has_any(q, [
            "example",
            "examples",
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

        if has_any(q, [
            "characteristic",
            "characteristics",
            "property",
            "properties",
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
            "solve a problem or perform a task."
        )

    # =====================================================
    # 🌐 HTML
    # =====================================================

    if "html" in q:
        return (
            "### 🌐 HTML\n\n"
            "HTML stands for **HyperText Markup Language**.\n\n"
            "It is used to structure content on web pages."
        )

    # =====================================================
    # 🎨 CSS
    # =====================================================

    if "css" in q:
        return (
            "### 🎨 CSS\n\n"
            "CSS stands for **Cascading Style Sheets**.\n\n"
            "It is used to style and control the layout of HTML pages."
        )

    # =====================================================
    # ⚡ JAVASCRIPT
    # =====================================================

    if "javascript" in q or "java script" in q:
        return (
            "### ⚡ JavaScript\n\n"
            "JavaScript is a programming language commonly used "
            "to make web pages interactive and dynamic."
        )

    # =====================================================
    # 🆘 HELP
    # =====================================================

    if (
        q == "help"
        or "what can you do" in q
        or "what else can i ask" in q
        or "features" in q
        or "how can you help" in q
    ):
        return (
            "# 🤖 CampusMate AI\n\n"

            "### 👤 About Sufiyaan\n"
            "- Who is Sufiyaan?\n"
            "- What is he studying?\n"
            "- What qualification does he have?\n"
            "- Which college does he attend?\n"
            "- What year is he in?\n"
            "- When will he graduate?\n"
            "- What is his CGPA?\n"
            "- What are his skills?\n"
            "- What technologies does he know?\n"
            "- What programming languages does he know?\n"
            "- What projects has he built?\n"
            "- What is his career goal?\n\n"

            "### 🤖 CampusMate\n"
            "- What is CampusMate AI?\n"
            "- Who created CampusMate?\n"
            "- How does CampusMate work?\n"
            "- What technologies were used?\n"
            "- Explain the CampusMate project.\n\n"

            "### 📚 Computer Science\n"
            "- Explain AI\n"
            "- Explain Machine Learning\n"
            "- Explain Deep Learning\n"
            "- Explain Python\n"
            "- Explain Java\n"
            "- Explain SQL\n"
            "- Explain DBMS\n"
            "- Explain Operating Systems\n"
            "- Explain Data Structures\n"
            "- Explain Algorithms\n"
            "- Explain HTML / CSS / JavaScript"
        )

    # =====================================================
    # 🔄 SMART FALLBACK
    # =====================================================

    return (
        "🤖 **CampusMate AI**\n\n"

        "I can help with **Sufiyaan's profile, education, "
        "qualification, skills, technologies, projects, CampusMate AI, "
        "college information and Computer Science topics.**\n\n"

        "Try asking:\n\n"

        "- 🎓 What is Sufiyaan studying?\n"
        "- 📚 What qualification does he have?\n"
        "- 🏫 Which college does he attend?\n"
        "- 📊 What is his CGPA?\n"
        "- 🛠️ What are his skills?\n"
        "- 💻 What technologies does he know?\n"
        "- 🚀 What projects has he built?\n"
        "- 🎯 What is his career goal?\n"
        "- 🤖 What is CampusMate AI?\n"
        "- 🧠 Explain AI\n"
        "- 📚 Explain Machine Learning\n\n"

        "Type **help** to see more topics."
    )


# =========================================================
# CHAT INPUT
# =========================================================

question = st.chat_input("Ask me anything...")


if question:

    st.session_state.messages.append({
        "role": "user",
        "content": question
    })

    with st.chat_message("user"):
        st.markdown(question)

    reply = get_reply(question)

    with st.chat_message("assistant"):
        st.markdown(reply)

    st.session_state.messages.append({
        "role": "assistant",
        "content": reply
    })
