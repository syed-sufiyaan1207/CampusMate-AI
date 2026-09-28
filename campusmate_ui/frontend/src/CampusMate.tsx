import { FrontendRendererArgs } from "@streamlit/component-v2-lib"
import { AnimatePresence, motion } from "motion/react"
import {
  BookOpen,
  Bot,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Clipboard,
  Copy,
  GraduationCap,
  ListChecks,
  Menu,
  Moon,
  PanelLeft,
  PenLine,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings2,
  Sparkles,
  Sun,
  Trash2,
  X,
  Zap,
  Paperclip,
} from "lucide-react"
import { FormEvent, useEffect, useMemo, useRef, useState } from "react"
import { cn } from "./lib/utils"
import { QuizFullscreen } from "./quiz/QuizFullscreen"
import { useQuizSession } from "./quiz/useQuizSession"
import { filterInternalQuizMessages } from "./quiz/filterMessages"

export type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

export type CampusMateStateShape = {
  submitted_prompt: { id: string; text: string } | null
  file_uploaded: {
    id: string
    name: string
    data: string
    type: string
  } | null
  uploaded_file: {
    id: string
    name: string
    data: string
    type: string
  } | null
  clear_requested: string | null
  theme: "light" | "dark"
}

export type CampusMateDataShape = {
  messages: ChatMessage[]
  profileName: string
  college: string
  modelName: string
}

export type CampusMateProps = Pick<
  FrontendRendererArgs<CampusMateStateShape, CampusMateDataShape>,
  "setStateValue" | "setTriggerValue"
> &
  CampusMateDataShape

const examples = [
  { label: "AI / ML", prompt: "Explain Machine Learning in simple terms" },
  { label: "Python", prompt: "Give me a simple Python program for binary search" },
  { label: "Exams", prompt: "Explain the OSI model in 5 marks exam POV" },
  { label: "Projects", prompt: "Help me improve my CampusMate AI project" },
]

const buildV1QuizPrompt = (topic: string) =>
  `Quiz me on ${topic}. Give me one MCQ at a time, wait for my answer, then tell me whether I am correct and continue.`

function formatInlineMarkdown(text: string) {
  const parts = text.split(
    /(\*\*[\s\S]+?\*\*|\*[\s\S]+?\*|`[^`]+`)/g
  )

  return parts.map((part, index) => {
    if (
      part.startsWith("**") &&
      part.endsWith("**") &&
      part.length > 4
    ) {
      return (
        <strong key={index}>
          {part.slice(2, -2)}
        </strong>
      )
    }

    if (
      part.startsWith("*") &&
      part.endsWith("*") &&
      !part.startsWith("**") &&
      part.length > 2
    ) {
      return (
        <em key={index}>
          {part.slice(1, -1)}
        </em>
      )
    }

    if (
      part.startsWith("`") &&
      part.endsWith("`") &&
      part.length > 2
    ) {
      return (
        <code className="inline-code" key={index}>
          {part.slice(1, -1)}
        </code>
      )
    }

    return <span key={index}>{part}</span>
  })
}

function formatMarkdown(text: string) {
  const blocks = text.split(/(```[\s\S]*?```)/g)

  return blocks.map((block, blockIndex) => {
    if (block.startsWith("```")) {
      const code = block
        .replace(/^```\w*\n?/, "")
        .replace(/```$/, "")
        .trimEnd()

      return (
        <div className="code-block-wrap" key={blockIndex}>
          <div className="code-block-header">
            <span className="code-block-label">Code</span>
            <button
          type="button"
          className="code-copy-button"
          onClick={async (event) => {
            const button = event.currentTarget

            try {
              await navigator.clipboard.writeText(code)

              button.dataset.copied = "true"

              window.setTimeout(() => {
                delete button.dataset.copied
              }, 1500)
            } catch {
              delete button.dataset.copied
            }
          }}
          aria-label="Copy code"
        >
          Copy
        </button>
          </div>
          <pre className="code-block">
            <code>{code}</code>
          </pre>
        </div>
      )
    }

    const lines = block.split("\n")

    return (
      <span key={blockIndex}>
        {lines.map((line, lineIndex) => {
          const trimmed = line.trim()

          if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
            return (
              <span className="markdown-list-item" key={lineIndex}>
                <span className="markdown-bullet">•</span>
                {formatInlineMarkdown(trimmed.slice(2))}
                {lineIndex < lines.length - 1 && <br />}
              </span>
            )
          }

          const numberedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/)

          if (numberedMatch) {
            return (
              <span className="markdown-list-item" key={lineIndex}>
                <span className="markdown-number">
                  {numberedMatch[1]}.
                </span>
                {formatInlineMarkdown(numberedMatch[2])}
                {lineIndex < lines.length - 1 && <br />}
              </span>
            )
          }

          if (trimmed.startsWith("### ")) {
            return (
              <span className="markdown-heading markdown-heading-3" key={lineIndex}>
                <strong>{formatInlineMarkdown(trimmed.slice(4))}</strong>
                {lineIndex < lines.length - 1 && <br />}
              </span>
            )
          }

          if (trimmed.startsWith("## ")) {
            return (
              <span className="markdown-heading markdown-heading-2" key={lineIndex}>
                <strong>{formatInlineMarkdown(trimmed.slice(3))}</strong>
                {lineIndex < lines.length - 1 && <br />}
              </span>
            )
          }

          if (trimmed.startsWith("# ")) {
            return (
              <span className="markdown-heading markdown-heading-1" key={lineIndex}>
                <strong>{formatInlineMarkdown(trimmed.slice(2))}</strong>
                {lineIndex < lines.length - 1 && <br />}
              </span>
            )
          }

          return (
            <span key={lineIndex}>
              {formatInlineMarkdown(line)}
              {lineIndex < lines.length - 1 && <br />}
            </span>
          )
        })}
      </span>
    )
  })
}

const CampusMate = ({
  messages,
  profileName,
  college,
  modelName,
  setStateValue,
  setTriggerValue,
}: CampusMateProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [theme, setTheme] = useState<"light" | "dark">("dark")
  const [input, setInput] = useState("")
  const [attachedFile, setAttachedFile] = useState<{
    name: string
    data: string
    type: string
  } | null>(null)
  const [search, setSearch] = useState("")
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mode, setMode] = useState<
    "AI / ML" | "Exam mode" | "Viva mode" | "Projects" | null
  >(null)
  const [studyModeOpen, setStudyModeOpen] = useState(false)
  const [studyTopic, setStudyTopic] = useState("")
  const [studyActivity, setStudyActivity] = useState<
    "Learn" | "Practice" | "Quiz" | "Revise" | null
  >(null)
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const composerInputRef = useRef<HTMLTextAreaElement>(null)

  const isProcessing =
    isSubmitting ||
    (messages.length > 0 &&
      messages[messages.length - 1]?.role === "user")

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages.length])

  useEffect(() => {
    if (
      isSubmitting &&
      messages.length > 0 &&
      messages[messages.length - 1]?.role === "assistant"
    ) {
      setIsSubmitting(false)
    }
  }, [messages, isSubmitting])

  useEffect(() => {
    if (mode && input && !input.startsWith(`${mode}: `)) {
      setInput(`${mode}: ${input}`)
    }
  }, [mode])

  const sendPrompt = (prompt: string) => {
    const text = prompt.trim()

    if ((!text && !attachedFile) || isProcessing) return

    setInput("")
    setSearch("")
    setIsSubmitting(true)

    setTriggerValue("submitted_prompt", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text,
      file_name: attachedFile?.name ?? null,
      file_data: attachedFile?.data ?? null,
      file_type: attachedFile?.type ?? null,
    })
  }

  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]

    if (!file) return

    const maxSize = 5 * 1024 * 1024

    if (file.size > maxSize) {
      window.alert("Please choose a file smaller than 5 MB.")
      event.target.value = ""
      return
    }

    const isPdf = file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf")

    const isTxt = file.type === "text/plain" ||
      file.name.toLowerCase().endsWith(".txt")

    if (!isPdf && !isTxt) {
      window.alert("Please choose a PDF or TXT file.")
      event.target.value = ""
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      const result = reader.result

      if (typeof result !== "string") return

      const filePayload = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: file.name,
        data: result,
        type: isPdf ? "application/pdf" : "text/plain",
      }

      setAttachedFile({
        name: filePayload.name,
        data: filePayload.data,
        type: filePayload.type,
      })

      setStateValue("uploaded_file", filePayload)
      setTriggerValue("file_uploaded", filePayload)
    }

    if (isPdf) {
      reader.readAsDataURL(file)
    } else {
      reader.readAsDataURL(file)
    }

    event.target.value = ""

    // Return focus to the message box so Enter sends the message
    // instead of reopening the file picker.
    window.setTimeout(() => {
      composerInputRef.current?.focus()
    }, 0)
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    sendPrompt(input)
  }

  const clearChat = () => {
    setInput("")
    setSearch("")
    setMode(null)
    quiz.clearRequests()

    setTriggerValue(
      "clear_requested",
      `${Date.now()}-${Math.random().toString(36).slice(2)}`
    )
  }

  const copyText = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)

      window.setTimeout(() => setCopiedIndex(null), 1400)
    } catch {
      setCopiedIndex(null)
    }
  }

  const regenerate = (index: number) => {
    const previousUser = [...messages.slice(0, index)]
      .reverse()
      .find((m) => m.role === "user")

    if (previousUser) {
      sendPrompt(previousUser.content)
    }
  }

  const quiz = useQuizSession(sendPrompt)

  /**
   * The quiz generation prompt and its structured reply are implementation
   * detail, so they are kept out of the chat transcript. Only the exact
   * request/response pair recorded by the quiz session is removed; every other
   * message, including normal replies that contain JSON, renders unchanged.
   */
  const visibleMessages = useMemo(
    () => filterInternalQuizMessages(messages, quiz.requests),
    [messages, quiz.requests]
  )

  const filteredMessages = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return visibleMessages

    return visibleMessages.filter((m) =>
      m.content.toLowerCase().includes(query)
    )
  }, [visibleMessages, search])

  useEffect(() => {
    quiz.sync(messages)
  }, [messages, quiz.sync])

  const closeStudyMode = () => {
    setStudyModeOpen(false)
    setStudyActivity(null)
    quiz.reset()
  }

  const returnToStudyModeSelection = () => {
    if (quiz.topic) setStudyTopic(quiz.topic)
    quiz.goBack()
  }

  const startStudySession = () => {
    const topic = studyTopic.trim()

    if (!topic || !studyActivity || isProcessing) return

    const activity = studyActivity

    const prompts = {
      Learn: `Teach me ${topic} step-by-step in simple terms. Explain the concepts clearly and give examples.`,
      Practice: `Help me practice ${topic}. Give me questions one at a time and wait for my answer before continuing.`,
      Quiz: buildV1QuizPrompt(topic),
      Revise: `Help me revise ${topic}. Give me concise revision notes with key points, important terms, and exam-focused information.`,
    }

    if (activity === "Quiz") {
      quiz.startQuiz(topic, messages.length)
      return
    }

    setStudyModeOpen(false)
    setStudyTopic("")
    setStudyActivity(null)
    sendPrompt(prompts[activity])
  }

  const fallbackToChatQuiz = () => {
    const topic = quiz.topic || studyTopic.trim()

    quiz.reset()
    setStudyModeOpen(false)
    setStudyActivity(null)
    sendPrompt(buildV1QuizPrompt(topic))
  }

  const selectMode = (
    nextMode: "AI / ML" | "Exam mode" | "Viva mode" | "Projects"
  ) => {
    setMode(nextMode)
    setInput(`${nextMode}: `)
  }

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark"

    setTheme(next)
    setStateValue("theme", next)
  }

  return (
    <div className={cn("campusmate-shell", theme)}>
      <aside
        className={cn(
          "sidebar",
          !sidebarOpen && "sidebar-collapsed"
        )}
      >
        <div className="sidebar-top">
          <div className="brand-mark">
            <GraduationCap size={18} />
          </div>

          {sidebarOpen && (
            <div className="brand-copy">
              <strong>CampusMate</strong>
              <span>AI study companion</span>
            </div>
          )}

          <button
            className="icon-button sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? (
              <ChevronLeft size={17} />
            ) : (
              <ChevronRight size={17} />
            )}
          </button>
        </div>

        <button
          className={cn(
            "new-chat",
            !sidebarOpen && "icon-only"
          )}
          onClick={clearChat}
          disabled={isProcessing}
        >
          <Plus size={17} />
          {sidebarOpen && <span>New chat</span>}
        </button>

        {sidebarOpen && (
          <>
            <div className="search-box">
              <Search size={15} />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search this chat"
                aria-label="Search this chat"
              />

              <span>Ctrl+K</span>
            </div>

            <div className="side-section">
              <div className="section-label">Quick modes</div>

              <button
                className={cn(
                  "side-link",
                  "study-mode-link",
                  studyModeOpen && "active"
                )}
                onClick={() => setStudyModeOpen(true)}
              >
                <GraduationCap size={16} />
                <span>Study Mode</span>
              </button>

              {(
                [
                  [Sparkles, "AI / ML"],
                  [BookOpen, "Exam mode"],
                  [Zap, "Viva mode"],
                  [Clipboard, "Projects"],
                ] as const
              ).map(([Icon, label]) => (
                <button
                  key={label}
                  className={cn(
                    "side-link",
                    mode === label && "active"
                  )}
                  onClick={() => selectMode(label)}
                >
                  <Icon size={16} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="side-section history-section">
              <div className="section-label">Recent</div>

              {visibleMessages.length === 0 ? (
                <div className="empty-history">
                  Your conversations will appear here.
                </div>
              ) : (
                <div className="history-list">
                  {visibleMessages
                    .filter((m) => m.role === "user")
                    .slice(-7)
                    .reverse()
                    .map((m, i) => (
                      <button
                        key={`${m.content}-${i}`}
                        className="history-item"
                        onClick={() => setInput(m.content)}
                      >
                        <span>{m.content}</span>
                      </button>
                    ))}
                </div>
              )}
            </div>

            <div className="sidebar-bottom">
              <button
                className="profile-card profile-button"
                onClick={() => setProfileOpen(true)}
              >
                <div className="avatar">
                  <CircleUserRound size={18} />
                </div>

                <div className="profile-copy">
                  <strong>{profileName}</strong>
                  <span>{college}</span>
                </div>
              </button>

              <button
                className="side-link"
                onClick={clearChat}
                disabled={isProcessing}
              >
                <Trash2 size={16} />
                <span>Clear chat</span>
              </button>

              <button
                className="side-link"
                onClick={() => setSettingsOpen(true)}
              >
                <Settings2 size={16} />
                <span>Settings</span>
              </button>
            </div>
          </>
        )}
      </aside>

      <AnimatePresence>
        {studyModeOpen && quiz.phase === "idle" && (
          <motion.div
            className="settings-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeStudyMode}
          >
            <motion.div
              className="settings-panel study-mode-panel"
              initial={{ opacity: 0, x: 30, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 30, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="settings-header">
                <div>
                  <div className="settings-title-row">
                    <GraduationCap size={20} />
                    <h2>Study Mode</h2>
                  </div>
                  <p>Choose a topic and how you want to study it.</p>
                </div>

                <button
                  className="icon-button"
                  onClick={closeStudyMode}
                  aria-label="Close Study Mode"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="study-mode-content">
                <>
                    <div className="study-mode-field">
                      <label htmlFor="study-topic">
                        What do you want to study?
                      </label>

                      <input
                        id="study-topic"
                        className="study-topic-input"
                        value={studyTopic}
                        onChange={(e) => setStudyTopic(e.target.value)}
                        placeholder="e.g. Decision Trees, OSI Model, Python..."
                        autoFocus
                      />
                    </div>

                    <div className="study-mode-field">
                      <label>Choose your activity</label>

                      <div className="study-activity-grid">
                        {(
                          [
                            [BookOpen, "Learn", "Understand the topic"],
                            [PenLine, "Practice", "Practice questions"],
                            [ListChecks, "Quiz", "Test your knowledge"],
                            [RefreshCw, "Revise", "Quick revision"],
                          ] as const
                        ).map(([Icon, activity, description]) => (
                          <button
                            key={activity}
                            type="button"
                            className={cn(
                              "study-activity-card",
                              studyActivity === activity && "active"
                            )}
                            onClick={() => setStudyActivity(activity)}
                          >
                            <span className="study-activity-icon">
                              <Icon size={20} />
                            </span>
                            <strong>{activity}</strong>
                            <span>{description}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="study-start-button"
                      disabled={
                        !studyTopic.trim() ||
                        !studyActivity ||
                        isProcessing
                      }
                      onClick={startStudySession}
                    >
                      <GraduationCap size={17} />
                      Start Study Session
                    </button>
                </>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {studyModeOpen && quiz.phase !== "idle" && (
          <QuizFullscreen
            quiz={quiz}
            onRetry={() => quiz.retry(messages.length)}
            onFallback={fallbackToChatQuiz}
            onBack={returnToStudyModeSelection}
            onExit={closeStudyMode}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {settingsOpen && (
          <motion.div
            className="settings-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSettingsOpen(false)}
          >
            <motion.div
              className="settings-panel"
              initial={{
                opacity: 0,
                x: 30,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: 30,
                scale: 0.98,
              }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="settings-header">
                <div>
                  <div className="settings-title-row">
                    <Settings2 size={20} />
                    <h2>Settings</h2>
                  </div>

                  <p>
                    Customize your CampusMate experience.
                  </p>
                </div>

                <button
                  className="icon-button"
                  onClick={() => setSettingsOpen(false)}
                  aria-label="Close settings"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="settings-section">
                <div className="settings-label">
                  Appearance
                </div>

                <button
                  className="settings-option"
                  onClick={toggleTheme}
                >
                  <div className="settings-option-info">
                    <strong>Theme</strong>
                    <span>
                      {theme === "dark"
                        ? "Dark mode"
                        : "Light mode"}
                    </span>
                  </div>

                  <div className="settings-option-icon">
                    {theme === "dark" ? (
                      <Moon size={18} />
                    ) : (
                      <Sun size={18} />
                    )}
                  </div>
                </button>
              </div>

              <div className="settings-section">
                <div className="settings-label">
                  AI MODEL
                </div>

                <div className="settings-option">
                  <div className="settings-option-info">
                    <strong>Current model</strong>
                    <span>{modelName}</span>
                  </div>

                  <div className="settings-option-icon">
                    <Bot size={18} />
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <div className="settings-label">
                  PROFILE
                </div>

                <div className="settings-option">
                  <div className="settings-option-info">
                    <strong>{profileName}</strong>
                    <span>{college}</span>
                  </div>

                  <div className="settings-option-icon">
                    <CircleUserRound size={18} />
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <div className="settings-label">
                  ABOUT
                </div>

                <div className="settings-about">
                  <div className="settings-about-icon">
                    <GraduationCap size={20} />
                  </div>

                  <div>
                    <strong>CampusMate AI</strong>
                    <span>
                      Your personal college AI study companion.
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {profileOpen && (
          <motion.div
            className="settings-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProfileOpen(false)}
          >
            <motion.div
              className="settings-panel profile-panel"
              initial={{
                opacity: 0,
                x: 30,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: 30,
                scale: 0.98,
              }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="settings-header">
                <div>
                  <div className="settings-title-row">
                    <CircleUserRound size={20} />
                    <h2>Profile</h2>
                  </div>

                  <p>
                    Your CampusMate student profile.
                  </p>
                </div>

                <button
                  className="icon-button"
                  onClick={() => setProfileOpen(false)}
                  aria-label="Close profile"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="profile-details">
                <div className="profile-hero">
                  <div className="profile-large-avatar">
                    S
                  </div>

                  <div>
                    <h3>Syed Sufiyaan</h3>
                    <p>
                      Computer Science Student · AI/ML Enthusiast
                    </p>
                  </div>
                </div>

                <div className="profile-grid">
                  <div className="profile-info-card">
                    <span className="profile-info-label">
                      College
                    </span>
                    <strong>M.S. Ramaiah</strong>
                  </div>

                  <div className="profile-info-card">
                    <span className="profile-info-label">
                      Course
                    </span>
                    <strong>
                      Diploma in Computer Science
                    </strong>
                  </div>

                  <div className="profile-info-card">
                    <span className="profile-info-label">
                      Year
                    </span>
                    <strong>3rd Year</strong>
                  </div>

                  <div className="profile-info-card">
                    <span className="profile-info-label">
                      Graduation
                    </span>
                    <strong>2027</strong>
                  </div>

                  <div className="profile-info-card">
                    <span className="profile-info-label">
                      CGPA
                    </span>
                    <strong>8.43</strong>
                  </div>

                  <div className="profile-info-card">
                    <span className="profile-info-label">
                      Career Goal
                    </span>
                    <strong>AI/ML Engineer</strong>
                  </div>
                </div>

                <div className="profile-section">
                  <span className="profile-section-title">
                    Skills
                  </span>

                  <div className="profile-tags">
                    <span>Python</span>
                    <span>HTML</span>
                    <span>MySQL</span>
                    <span>Jupyter Notebook</span>
                    <span>Google Colab</span>
                  </div>
                </div>

                <div className="profile-section">
                  <span className="profile-section-title">
                    Projects
                  </span>

                  <div className="profile-project">
                    <strong>CampusMate AI</strong>
                    <span>
                      College assistant & study buddy
                    </span>
                  </div>

                  <div className="profile-project">
                    <strong>Lyrics Sync</strong>
                    <span>
                      Python-based synchronized lyrics project
                    </span>
                  </div>
                </div>

                <div className="profile-links">
                  <a
                    href="https://github.com/syed-sufiyaan1207"
                    target="_blank"
                    rel="noreferrer"
                    className="profile-link"
                  >
                    GitHub ↗
                  </a>

                  <a
                    href="https://linkedin.com/in/syed-sufiyaan-609ab6436"
                    target="_blank"
                    rel="noreferrer"
                    className="profile-link"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="main-panel">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            <div className="status-dot" />

            <span>CampusMate AI</span>

            <span className="model-pill">
              {modelName}
            </span>
          </div>

          <div className="topbar-actions">
            <button
              className="icon-button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun size={17} />
              ) : (
                <Moon size={17} />
              )}
            </button>

            <button
              className="profile-pill"
              onClick={() => setProfileOpen(true)}
            >
              <span className="mini-avatar">S</span>
              {profileName}
            </button>
          </div>
        </header>

        <section
          className="chat-area"
          aria-live="polite"
        >
          {visibleMessages.length === 0 ? (
            <motion.div
              className="welcome"
              initial={{
                opacity: 0,
                y: 14,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.45,
              }}
            >
              <div className="hero-orb">
                <Bot size={30} />
              </div>

              <div className="eyebrow">
                <Sparkles size={13} />
                COLLEGE × AI
              </div>

              <h1>
                What are we building
                <br />
                <em>today, Sufi?</em>
              </h1>

              <p>
                Your study buddy for code, exams, projects,
                AI/ML and everything CS.
              </p>

              <div className="example-grid">
                {examples.map((item) => (
                  <button
                    key={item.label}
                    className="example-card"
                    onClick={() => sendPrompt(item.prompt)}
                    disabled={isProcessing}
                  >
                    <span className="example-label">
                      {item.label}
                    </span>

                    <span>{item.prompt}</span>

                    <ChevronRight size={15} />
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="messages-wrap">
              <AnimatePresence initial={false}>
                {filteredMessages.map((message, index) => (
                  <motion.div
                    key={`${index}-${message.role}-${message.content.slice(
                      0,
                      20
                    )}`}
                    className={cn(
                      "message-row",
                      message.role
                    )}
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.22,
                    }}
                  >
                    <div
                      className={cn(
                        "message-avatar",
                        message.role === "assistant"
                          ? "ai"
                          : "user"
                      )}
                    >
                      {message.role === "assistant" ? (
                        <Sparkles size={15} />
                      ) : (
                        "S"
                      )}
                    </div>

                    <div className="message-content">
                      <div className="message-meta">
                        {message.role === "assistant"
                          ? "CampusMate"
                          : profileName}
                      </div>

                      <div className="message-text">
                        {formatMarkdown(message.content)}
                      </div>

                      {message.role === "assistant" && (
                        <div className="message-actions">
                          <button
                            onClick={() =>
                              copyText(
                                message.content,
                                index
                              )
                            }
                          >
                            <Copy size={13} />
                            {copiedIndex === index
                              ? "Copied"
                              : "Copy"}
                          </button>

                          <button
                            onClick={() =>
                              regenerate(index)
                            }
                            disabled={isProcessing}
                          >
                            <Zap size={13} />
                            Regenerate
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isSubmitting && (
                <motion.div
                  className="message-row assistant processing-row"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                >
                  <div className="message-avatar ai">
                    <Sparkles size={15} />
                  </div>

                  <div className="message-content">
                    <div className="message-meta">
                      CampusMate
                    </div>

                    <div className="message-text">
                      <span className="typing-indicator">
                        Thinking
                        <span>.</span>
                        <span>.</span>
                        <span>.</span>
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {search.trim() &&
                filteredMessages.length === 0 && (
                  <div className="empty-history search-empty">
                    No messages match "{search}".
                  </div>
                )}

              <div ref={bottomRef} />
            </div>
          )}
        </section>

        <div className="composer-zone">
          <form
            className="composer"
            onSubmit={onSubmit}
          >
            <input
              id="campusmate-file-input"
              className="campusmate-file-input"
              type="file"
              accept=".pdf,.txt,application/pdf,text/plain"
              onChange={handleFileSelect}
              aria-label="Choose PDF or TXT file"
            />

            {attachedFile && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 14px 0",
                  fontSize: "13px",
                  opacity: 0.9,
                }}
              >
                <Paperclip size={15} />
                <span>{attachedFile.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    setAttachedFile(null)
                    setStateValue("uploaded_file", null)
                  }}
                  style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    fontSize: "16px",
                    opacity: 0.7,
                  }}
                  aria-label="Remove attached file"
                >
                  ×
                </button>
              </div>
            )}

            <div className="composer-top">
              <div
                className="attach-button"
                aria-label="Attach PDF or TXT"
                title="Attach PDF or TXT"
              >
                <Paperclip size={18} />
              </div>

              <textarea
                ref={composerInputRef}
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault()
                    e.stopPropagation()

                    if (!isProcessing) {
                      sendPrompt(input)
                    }
                  }
                }}
                placeholder={
                  isProcessing
                    ? "CampusMate is thinking..."
                    : "Ask CampusMate anything..."
                }
                rows={1}
                disabled={isProcessing}
                aria-label="Message CampusMate"
              />

              <button
                className="send-button"
                type="button"
                onClick={() => sendPrompt(input)}
                disabled={
                  (!input.trim() && !attachedFile) || isProcessing
                }
                aria-label="Send"
              >
                <Send size={17} />
              </button>
            </div>

            <div className="composer-bottom">
              <div className="composer-hint">
                <PanelLeft size={13} />
                Shift + Enter for a new line
              </div>

              <div className="composer-hint">
                {visibleMessages.length} messages · Gemini powered
              </div>
            </div>
          </form>

          <p className="disclaimer">
            CampusMate can make mistakes. Verify important
            academic or technical information.
          </p>
        </div>
      </main>
    </div>
  )
}

export default CampusMate
