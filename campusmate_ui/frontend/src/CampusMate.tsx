import { FrontendRendererArgs } from "@streamlit/component-v2-lib"
import { AnimatePresence, motion } from "motion/react"
import {
  BookOpen,
  Bot,
  Camera,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Clipboard,
  Copy,
  GraduationCap,
  Image,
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
import {
  FormEvent,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { cn } from "./lib/utils"
import katex from "katex"
import "katex/dist/katex.min.css"
import { QuizFullscreen } from "./quiz/QuizFullscreen"
import { useQuizSession } from "./quiz/useQuizSession"
import {
  filterInternalQuizMessages,
  isInternalQuizMessage,
} from "./quiz/filterMessages"
import { ConversationList } from "./chat/ConversationList"
import { useConversations } from "./chat/useConversations"
import type {
  ChatMessage,
  ConversationSummary,
  TriggerSetter,
} from "./chat/types"

export type { ChatMessage }

export type CampusMateStateShape = {
  submitted_prompt: {
    id: string
    text: string
    file_name: string | null
    file_data: string | null
    file_type: string | null
    file_size: number | null
  } | null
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
  new_conversation: { id: string; quizActive: boolean } | null
  open_conversation: { id: string; quizActive: boolean } | null
  delete_conversation: { id: string; quizActive: boolean } | null
  persist_signal: {
    id: string
    quizInternalIndices: number[]
  } | null
  quiz_context: { id: string; baselines: number[] } | null
}

export type CampusMateDataShape = {
  messages: ChatMessage[]
  profileName: string
  college: string
  modelName: string
  conversations: ConversationSummary[]
  activeConversationId: string | null
  pending: boolean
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

function renderMath(text: string) {
  const parts = text.split(
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$)/g
  )

  return parts.map((part, index) => {
    const isDisplay =
      (part.startsWith("$$") && part.endsWith("$$")) ||
      (part.startsWith("\\[") && part.endsWith("\\]"))

    const isMath =
      isDisplay ||
      (part.startsWith("$") && part.endsWith("$") && !part.startsWith("$$")) ||
      (part.startsWith("\\(") && part.endsWith("\\)"))

    if (!isMath) return <span key={index}>{part}</span>

    const expression = isDisplay
      ? part.slice(2, -2)
      : part.startsWith("$")
        ? part.slice(1, -1)
        : part.slice(2, -2)

    try {
      const html = katex.renderToString(expression.trim(), {
        displayMode: isDisplay,
        throwOnError: false,
        strict: "ignore",
      })

      return (
        <span
          key={index}
          className={isDisplay ? "markdown-math-display" : "markdown-math"}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )
    } catch {
      return <span key={index}>{part}</span>
    }
  })
}

function formatInlineMarkdown(text: string) {
  const parts = text.split(
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$|\*\*[\s\S]+?\*\*|\*[\s\S]+?\*|`[^`]+`)/g
  )

  return parts.map((part, index) => {
    if (
      (part.startsWith("$$") && part.endsWith("$$")) ||
      (part.startsWith("\\[") && part.endsWith("\\]")) ||
      (part.startsWith("\\(") && part.endsWith("\\)")) ||
      (part.startsWith("$") && part.endsWith("$") && !part.startsWith("$$"))
    ) {
      return <span key={index}>{renderMath(part)}</span>
    }

    if (
      part.startsWith("**") &&
      part.endsWith("**") &&
      part.length > 4
    ) {
      return (
        <strong key={index}>
          {renderMath(part.slice(2, -2))}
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
          {renderMath(part.slice(1, -1))}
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

    return <span key={index}>{renderMath(part)}</span>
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

/**
 * Render cache for `formatMarkdown`.
 *
 * The component is redelivered its props roughly every 0.15s by the fragment
 * tick, and each delivery produces brand new message objects, so every message
 * re-parses its markdown on every tick even when the text has not changed. With
 * a long conversation that is the bulk of the frame cost and it is what makes
 * the UI feel laggy.
 *
 * The nodes are immutable React elements keyed by their own position, so
 * returning the same element for the same text is safe. Bounded so a very long
 * session cannot grow it without limit; the oldest entry is dropped first.
 */
const MARKDOWN_CACHE_LIMIT = 300
const markdownCache = new Map<string, ReactNode>()

function renderMarkdown(text: string) {
  const cached = markdownCache.get(text)

  if (cached) return cached

  const node = formatMarkdown(text)

  markdownCache.set(text, node)

  if (markdownCache.size > MARKDOWN_CACHE_LIMIT) {
    const oldest = markdownCache.keys().next().value

    if (oldest !== undefined) markdownCache.delete(oldest)
  }

  return node
}

const CampusMate = ({
  messages,
  profileName,
  college,
  modelName,
  conversations,
  activeConversationId,
  pending,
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
    size: number
  } | null>(null)
  const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false)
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
  const [confirmClear, setConfirmClear] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const bottomRef = useRef<HTMLDivElement>(null)
  const composerInputRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const activeConversationIdRef = useRef<string | null>(
    activeConversationId
  )

  activeConversationIdRef.current = activeConversationId

  /**
   * `pending` is the server's explicit signal that this conversation is
   * between "question sent" and "assistant finished". V2 guessed the same
   * thing from the last message's role, which made the UI briefly look idle
   * on an empty or restored conversation, and it never reflected the state
   * after a reload. The server now owns it, and the role heuristic is kept
   * only as a same-tick bridge so the composer does not flicker between the
   * click and the first rerun carrying `pending`.
   */
  const isProcessing = pending || isSubmitting

  /**
   * Releases the optimistic submit flag once the server reports the turn done.
   *
   * `sendPrompt` raises `isSubmitting` immediately so the composer does not
   * flicker before the first rerun carrying `pending`. It used to be cleared by
   * an effect keyed on "the last message is an assistant message", but V3 moved
   * that decision to the server and the old effect went with it, leaving the
   * setter with no call site. The flag then latched true for the rest of the
   * session, which pinned `isProcessing` high, and with it `switchLocked`.
   * That disabled every row in the sidebar and made `openConversation` return
   * before it ever raised the trigger, so clicking a conversation did nothing.
   *
   * The release waits for `pending` to have gone true first. Clearing on a bare
   * `!pending` would fire on the very next tick, before the server had even
   * accepted the prompt, and reproduce the flicker this flag exists to prevent.
   */
  const turnStartedRef = useRef(false)

  if (pending) turnStartedRef.current = true

  useEffect(() => {
    if (!isSubmitting) {
      turnStartedRef.current = false
      return
    }

    if (pending) return

    const last = messages[messages.length - 1]
    const answered = last?.role === "assistant"

    if (!turnStartedRef.current && !answered) return

    turnStartedRef.current = false
    setIsSubmitting(false)
  }, [isSubmitting, pending, messages])

  const handleComposerPaste = (event: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = Array.from(event.clipboardData.items)
    const fileItem = items.find((item) => item.kind === "file")

    if (!fileItem) return

    const file = fileItem.getAsFile()
    if (!file) return

    event.preventDefault()

    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      window.alert("Please choose a file smaller than 5 MB.")
      return
    }

    const lowerName = file.name.toLowerCase()
    const isPdf = file.type === "application/pdf" || lowerName.endsWith(".pdf")
    const isTxt = file.type === "text/plain" || lowerName.endsWith(".txt")
    const isJpeg = file.type === "image/jpeg" || lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")
    const isPng = file.type === "image/png" || lowerName.endsWith(".png")
    const isWebp = file.type === "image/webp" || lowerName.endsWith(".webp")
    const isImage = isJpeg || isPng || isWebp

    if (!isPdf && !isTxt && !isImage) {
      window.alert("Please paste a PDF, TXT, JPG, PNG, or WEBP file.")
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      const result = reader.result
      if (typeof result !== "string") return

      const filePayload = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: file.name || "Pasted file",
        data: result,
        type:
          file.type ||
          (isPdf
            ? "application/pdf"
            : isTxt
              ? "text/plain"
              : isJpeg
                ? "image/jpeg"
                : isPng
                  ? "image/png"
                  : "image/webp"),
      }

      setAttachedFile({
        name: filePayload.name,
        data: filePayload.data,
        type: filePayload.type,
        size: file.size,
      })

      setStateValue("uploaded_file", filePayload)
      setTriggerValue("file_uploaded", filePayload)
      setAttachmentMenuOpen(false)

      setTimeout(() => composerInputRef.current?.focus(), 0)
    }

    reader.readAsDataURL(file)
  }

  const sendPrompt = (prompt: string) => {
    const text = prompt.trim()

    if ((!text && !attachedFile) || isProcessing) return

    setInput("")
    setIsSubmitting(true)

    // `search` is deliberately not cleared here. It now filters the sidebar
    // conversation titles, and that filter should survive a message being
    // sent inside the conversation being viewed.
    setTriggerValue("submitted_prompt", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text,
      file_name: attachedFile?.name ?? null,
      file_data: attachedFile?.data ?? null,
      file_type: attachedFile?.type ?? null,
      file_size: attachedFile?.size ?? null,
    })

    setAttachedFile(null)
    setStateValue("uploaded_file", null)
  }

  const quiz = useQuizSession(sendPrompt)

  /**
   * True while a quiz is generating, running, or showing results. Switching
   * conversations is refused in that window: the quiz session is browser-side
   * state, so replacing the transcript underneath it would corrupt both.
   */
  const quizActive = quiz.phase !== "idle"

  /**
   * Indices of messages that belong to a quiz generation round.
   *
   * Two sources are combined on purpose:
   *  - `kind === "quiz_internal"`, stamped by the server from an earlier round,
   *    so it still holds after a browser refresh.
   *  - the live `quiz.requests` baselines, which cover the round that is still
   *    streaming and has not been stamped yet.
   *
   * This list is reported to the server, which is the only place that can
   * persist it. Re-deriving it in the browser on load is precisely the V2 bug
   * that let raw quiz prompts reappear after a reload, and guessing it from
   * message text would hide legitimate replies that merely contain JSON.
   */
  const internalQuizIndices = useMemo(() => {
    const indices: number[] = []

    messages.forEach((_, index) => {
      if (
        messages[index]?.kind === "quiz_internal" ||
        isInternalQuizMessage(messages, quiz.requests, index)
      ) {
        indices.push(index)
      }
    })

    return indices
  }, [messages, quiz.requests])

  /**
   * Conversation switching is refused while a response is streaming or a
   * fullscreen quiz is live. Reloading the transcript mid-stream would route
   * the assistant's remaining chunks into a different conversation.
   */

  const switchLocked = isProcessing || quizActive

  const {
    visibleConversations,
    openConversation,
    startNewConversation,
    deleteConversation,
  } = useConversations({
    conversations,
    activeConversationId,
    search,
    now,
    locked: switchLocked,
    quizActive,
    // Streamlit types `setTriggerValue` against the entire state shape, which
    // is wider than the keys this hook writes, so a direct assignment fails
    // parameter-variance checking. Narrowed once here; the hook only ever
    // writes the names declared in `ConversationTriggerName`.
    setTriggerValue: setTriggerValue as unknown as TriggerSetter,
  })

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages.length])

  // Keeps the sidebar's relative timestamps honest without re-rendering the
  // transcript, and only ticks while a response is actually in flight.
  useEffect(() => {
    if (!isProcessing) return

    const timer = window.setInterval(
      () => setNow(Date.now()),
      30_000
    )

    return () => window.clearInterval(timer)
  }, [isProcessing])

  /**
   * Reports a completed assistant turn back to Python, together with the
   * indices that belong to a quiz generation round.
   *
   * The server already persists on its own `done` event; this second,
   * idempotent signal is what carries the quiz indices, because only the
   * browser knows them. It is keyed on message content so a re-render cannot
   * fire it repeatedly.
   */
  const lastSignalledRef = useRef<string | null>(null)

  useEffect(() => {
    if (isProcessing) return

    const last = messages[messages.length - 1]

    if (!last || last.role !== "assistant" || !last.content.trim()) {
      return
    }

    if (lastSignalledRef.current === last.content) return

    lastSignalledRef.current = last.content

    setTriggerValue("persist_signal", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      quizInternalIndices: internalQuizIndices,
    })
  }, [isProcessing, messages, internalQuizIndices, setTriggerValue])

  /**
   * Reports quiz request baselines to Python as soon as the browser knows them,
   * which is before the assistant reply exists.
   *
   * This is the signal that makes the guarantee airtight. Marking the request
   * on turn completion instead would leave a window in which the raw quiz JSON
   * had already been written to disk as an ordinary message; if the app were
   * closed in that window the raw prompt would come back permanently visible
   * and would be replayed into Gemini context. The reply inherits the kind of
   * the message it answers, so the whole pair is marked from the first chunk.
   */
  const reportedBaselinesRef = useRef<string>("")

  useEffect(() => {
    const key = quiz.requests
      .map((request) => request.baseline)
      .join(",")

    if (!key || key === reportedBaselinesRef.current) return

    reportedBaselinesRef.current = key

    setTriggerValue("quiz_context", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      baselines: quiz.requests.map((request) => request.baseline),
    })
  }, [quiz.requests, setTriggerValue])

  useEffect(() => {
    if (mode && input && !input.startsWith(`${mode}: `)) {
      setInput(`${mode}: ${input}`)
    }
  }, [mode])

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

    const lowerName = file.name.toLowerCase()

    const isPdf = file.type === "application/pdf" ||
      lowerName.endsWith(".pdf")

    const isTxt = file.type === "text/plain" ||
      lowerName.endsWith(".txt")

    const isJpeg = file.type === "image/jpeg" ||
      lowerName.endsWith(".jpg") ||
      lowerName.endsWith(".jpeg")

    const isPng = file.type === "image/png" ||
      lowerName.endsWith(".png")

    const isWebp = file.type === "image/webp" ||
      lowerName.endsWith(".webp")

    const isImage = isJpeg || isPng || isWebp

    if (!isPdf && !isTxt && !isImage) {
      window.alert("Please choose a PDF, TXT, JPG, PNG, or WEBP file.")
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
        type: file.type ||
          (isPdf
            ? "application/pdf"
            : isTxt
              ? "text/plain"
              : isJpeg
                ? "image/jpeg"
                : isPng
                  ? "image/png"
                  : "image/webp"),
      }

      // `size` travels with the request so the server can persist attachment
      // metadata alongside the message. The file body itself is never stored.
      setAttachedFile({
        name: filePayload.name,
        data: filePayload.data,
        type: filePayload.type,
        size: file.size,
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

  /**
   * Clear Chat deletes the active conversation from the store and reopens an
   * empty chat. The confirmation lives in the sidebar, so this is only called
   * once the user has accepted it.
   *
   * `quiz.clearRequests()` is still required: the recorded baselines point into
   * the transcript that is about to be discarded, and a later message landing
   * on a stale index must not be hidden by mistake.
   */
  const clearChat = () => {
    setInput("")
    setSearch("")
    setMode(null)
    setAttachedFile(null)
    quiz.clearRequests()

    const target = activeConversationIdRef.current

    if (target) {
      // Routed through the normal delete path so the store, the sidebar list,
      // and the active pointer all stay consistent.
      deleteConversation(target)
      return
    }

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

  /**
   * The transcript as it should be rendered.
   *
   * Two filters are applied, and the distinction matters:
   *  - `kind === "quiz_internal"` is what the server persisted, so it keeps
   *    working across a browser refresh. This is the fix for the V2 bug where
   *    the raw quiz prompt and sentinel JSON reappeared after a reload,
   *    because the old filter relied on browser-only baselines.
   *  - `filterInternalQuizMessages` hides the round that is still streaming
   *    and has not been stamped yet.
   *
   * Nothing is inferred from message text, so a legitimate reply that happens
   * to contain JSON still renders.
   */
  const visibleMessages = useMemo(
    () =>
      filterInternalQuizMessages(
        messages.filter(
          (message) => message.kind !== "quiz_internal"
        ),
        quiz.requests
      ),
    [messages, quiz.requests]
  )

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
          onClick={startNewConversation}
          disabled={switchLocked}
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
                placeholder="Search conversations"
                aria-label="Search conversations by title"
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

            {/*
              Real conversations now, not the last seven user messages of the
              chat that happens to be open. The V2 list was derived from the
              live transcript, so it could only ever show one conversation and
              clicking a row just copied its text into the composer.
            */}
            <div className="side-section history-section">
              <div className="section-label">Conversations</div>

              <ConversationList
                conversations={visibleConversations}
                activeConversationId={activeConversationId}
                search={search}
                now={now}
                locked={switchLocked}
                onOpen={openConversation}
              />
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

              {/*
                Clear Chat removes the active conversation from the store, so
                it is destructive and irreversible. A single click on "Clear
                chat" in V2 wiped the transcript with no confirmation, and in
                V3 that would also silently delete stored history.
              */}
              {confirmClear ? (
                <div className="clear-confirm">
                  <p>
                    Delete this conversation? This cannot be undone.
                  </p>

                  <div className="clear-confirm-actions">
                    <button
                      className="clear-confirm-cancel"
                      onClick={() => setConfirmClear(false)}
                    >
                      Cancel
                    </button>

                    <button
                      className="clear-confirm-accept"
                      onClick={() => {
                        setConfirmClear(false)
                        clearChat()
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className="side-link"
                  onClick={() => setConfirmClear(true)}
                  disabled={switchLocked}
                >
                  <Trash2 size={16} />
                  <span>Clear chat</span>
                </button>
              )}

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
                {visibleMessages.map((message, index) => (
                  <motion.div
                    /*
                     * Server-generated stable id. The V2 key mixed in the array
                     * index, so switching conversations reused keys across
                     * different transcripts and React could keep stale
                     * animation/child state attached to the wrong message.
                     * The index remains only as a fallback for a legacy
                     * transcript restored from before ids were persisted.
                     */
                    key={
                      message.id ??
                      `legacy-${index}-${message.role}`
                    }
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
                        {renderMarkdown(message.content)}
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
              ref={fileInputRef}
              className="campusmate-file-input"
              type="file"
              accept=".pdf,.txt,.jpg,.jpeg,.png,.webp,application/pdf,text/plain,image/jpeg,image/png,image/webp"
              onChange={handleFileSelect}
              aria-label="Choose a file"
            />

            <input
              ref={imageInputRef}
              id="campusmate-image-input"
              className="campusmate-file-input"
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              aria-label="Choose an image"
            />

            <input
              ref={cameraInputRef}
              id="campusmate-camera-input"
              className="campusmate-file-input"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileSelect}
              aria-label="Take a photo"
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
              <div style={{ position: "relative" }}>
                <button
                  type="button"
                  className="attach-button"
                  aria-label="Attach a file or image"
                  title="Attach a file or image"
                  aria-expanded={attachmentMenuOpen}
                  onClick={() => {
                    if (isProcessing) return
                    setAttachmentMenuOpen((open) => !open)
                  }}
                  disabled={isProcessing}
                >
                  <Paperclip size={18} />
                </button>

                {attachmentMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Attachment options"
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: "calc(100% + 10px)",
                      zIndex: 20,
                      minWidth: "190px",
                      padding: "6px",
                      borderRadius: "12px",
                      background: "var(--cm-surface, rgba(20, 20, 24, 0.98))",
                      border: "1px solid var(--cm-border, rgba(255, 255, 255, 0.12))",
                      boxShadow: "0 12px 30px rgba(0, 0, 0, 0.28)",
                    }}
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAttachmentMenuOpen(false)
                        cameraInputRef.current?.click()
                      }}
                      style={{
                        display: "flex",
                        width: "100%",
                        alignItems: "center",
                        gap: "10px",
                        border: "none",
                        background: "transparent",
                        color: "inherit",
                        padding: "9px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <Camera size={16} aria-hidden="true" />
                      <span>Camera</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAttachmentMenuOpen(false)
                        imageInputRef.current?.click()
                      }}
                      style={{
                        display: "flex",
                        width: "100%",
                        alignItems: "center",
                        gap: "10px",
                        border: "none",
                        background: "transparent",
                        color: "inherit",
                        padding: "9px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <Image size={16} aria-hidden="true" />
                      <span>Photos</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setAttachmentMenuOpen(false)
                        fileInputRef.current?.click()
                      }}
                      style={{
                        display: "flex",
                        width: "100%",
                        alignItems: "center",
                        gap: "10px",
                        border: "none",
                        background: "transparent",
                        color: "inherit",
                        padding: "9px 10px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      <Paperclip size={16} />
                      <span>Files</span>
                    </button>
                  </div>
                )}
              </div>

              <textarea
                ref={composerInputRef}
                value={input}
                onPaste={handleComposerPaste}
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

