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
  Menu,
  Moon,
  PanelLeft,
  Plus,
  Search,
  Send,
  Settings2,
  Sparkles,
  Sun,
  Trash2,
  X,
  Zap,
} from "lucide-react"
import { FormEvent, useEffect, useMemo, useRef, useState } from "react"
import { cn } from "./lib/utils"

export type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

export type CampusMateStateShape = {
  submitted_prompt: { id: string; text: string } | null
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
  "setStateValue"
> & CampusMateDataShape

const examples = [
  { label: "AI / ML", prompt: "Explain Machine Learning in simple terms" },
  { label: "Python", prompt: "Give me a simple Python program for binary search" },
  { label: "Exams", prompt: "Explain the OSI model in 5 marks exam POV" },
  { label: "Projects", prompt: "Help me improve my CampusMate AI project" },
]

function formatMarkdown(text: string) {
  const blocks = text.split(/(```[\s\S]*?```)/g)

  return blocks.map((block, index) => {
    if (block.startsWith("```")) {
      const lines = block
        .replace(/^```\w*\n?/, "")
        .replace(/```$/, "")
        .trimEnd()

      return (
        <pre className="code-block" key={index}>
          <code>{lines}</code>
        </pre>
      )
    }

    const lines = block.split("\n")

    return (
      <span key={index}>
        {lines.map((line, lineIndex) => (
          <span key={lineIndex}>
            {line}
            {lineIndex < lines.length - 1 && <br />}
          </span>
        ))}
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
}: CampusMateProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [theme, setTheme] = useState<"light" | "dark">("dark")
  const [input, setInput] = useState("")
  const [search, setSearch] = useState("")
  const [settingsOpen, setSettingsOpen] = useState(false)

  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages.length])

  const filteredMessages = useMemo(() => {
    if (!search.trim()) return messages

    const query = search.toLowerCase()

    return messages.filter((m) =>
      m.content.toLowerCase().includes(query)
    )
  }, [messages, search])

  const sendPrompt = (prompt: string) => {
    const text = prompt.trim()

    if (!text) return

    setInput("")

    setStateValue("submitted_prompt", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text,
    })
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    sendPrompt(input)
  }

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard can be unavailable in embedded browser contexts.
    }
  }

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark"

    setTheme(next)
    setStateValue("theme", next)
  }

  return (
    <div className={cn("campusmate-shell", theme)}>
      {/* SIDEBAR */}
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
          onClick={() => setInput("")}
        >
          <Plus size={17} />

          {sidebarOpen && <span>New chat</span>}
        </button>

        {sidebarOpen && (
          <>
            {/* SEARCH */}
            <div className="search-box">
              <Search size={15} />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search this chat"
              />

              <span>⌘K</span>
            </div>

            {/* QUICK MODES */}
            <div className="side-section">
              <div className="section-label">
                Quick modes
              </div>

              {[
                [Sparkles, "AI / ML"],
                [BookOpen, "Exam mode"],
                [Zap, "Viva mode"],
                [Clipboard, "Projects"],
              ].map(([Icon, label]) => {
                const IconComponent = Icon as typeof Sparkles

                return (
                  <button
                    key={String(label)}
                    className="side-link"
                    onClick={() =>
                      setInput(String(label) + ": ")
                    }
                  >
                    <IconComponent size={16} />
                    <span>{label}</span>
                  </button>
                )
              })}
            </div>

            {/* RECENT */}
            <div className="side-section history-section">
              <div className="section-label">
                Recent
              </div>

              {messages.length === 0 ? (
                <div className="empty-history">
                  Your conversations will appear here.
                </div>
              ) : (
                <div className="history-list">
                  {messages
                    .filter((m) => m.role === "user")
                    .slice(-7)
                    .reverse()
                    .map((m, i) => (
                      <button
                        key={i}
                        className="history-item"
                        onClick={() => setInput(m.content)}
                      >
                        <span>{m.content}</span>
                      </button>
                    ))}
                </div>
              )}
            </div>

            {/* SIDEBAR BOTTOM */}
            <div className="sidebar-bottom">
              <div className="profile-card">
                <div className="avatar">
                  <CircleUserRound size={18} />
                </div>

                <div className="profile-copy">
                  <strong>{profileName}</strong>
                  <span>{college}</span>
                </div>
              </div>

              {/* CLEAR CHAT */}
              <button
                className="side-link"
                onClick={() =>
                  setStateValue(
                    "clear_requested",
                    `${Date.now()}`
                  )
                }
              >
                <Trash2 size={16} />
                <span>Clear chat</span>
              </button>

              {/* SETTINGS */}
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

      {/* SETTINGS PANEL */}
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
              {/* SETTINGS HEADER */}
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

              {/* APPEARANCE */}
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

              {/* AI MODEL */}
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

              {/* PROFILE */}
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

              {/* ABOUT */}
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
                      Your personal college AI study
                      companion.
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN PANEL */}
      <main className="main-panel">
        {/* TOP BAR */}
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu"
              onClick={() =>
                setSidebarOpen(!sidebarOpen)
              }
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

            <button className="profile-pill">
              <span className="mini-avatar">S</span>
              {profileName}
            </button>
          </div>
        </header>

        {/* CHAT AREA */}
        <section className="chat-area">
          {messages.length === 0 ? (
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
                Your study buddy for code, exams,
                projects, AI/ML and everything CS.
              </p>

              <div className="example-grid">
                {examples.map((item) => (
                  <button
                    key={item.label}
                    className="example-card"
                    onClick={() =>
                      sendPrompt(item.prompt)
                    }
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
                {filteredMessages.map(
                  (message, index) => (
                    <motion.div
                      key={`${index}-${message.role}`}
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
                        {message.role ===
                        "assistant" ? (
                          <Sparkles size={15} />
                        ) : (
                          "S"
                        )}
                      </div>

                      <div className="message-content">
                        <div className="message-meta">
                          {message.role ===
                          "assistant"
                            ? "CampusMate"
                            : profileName}
                        </div>

                        <div className="message-text">
                          {formatMarkdown(
                            message.content
                          )}
                        </div>

                        {message.role ===
                          "assistant" && (
                          <div className="message-actions">
                            <button
                              onClick={() =>
                                copyText(
                                  message.content
                                )
                              }
                            >
                              <Copy size={13} />
                              Copy
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>
          )}
        </section>

        {/* COMPOSER */}
        <div className="composer-zone">
          <form
            className="composer"
            onSubmit={onSubmit}
          >
            <div className="composer-top">
              <textarea
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey
                  ) {
                    e.preventDefault()
                    sendPrompt(input)
                  }
                }}
                placeholder="Ask CampusMate anything..."
                rows={1}
              />

              <button
                className="send-button"
                type="submit"
                disabled={!input.trim()}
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
                {messages.length} messages · Gemini
                powered
              </div>
            </div>
          </form>

          <p className="disclaimer">
            CampusMate can make mistakes. Verify
            important academic or technical
            information.
          </p>
        </div>
      </main>
    </div>
  )
}

export default CampusMate