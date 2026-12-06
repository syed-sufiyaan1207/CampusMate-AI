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
  LogOut,
  Menu,
  Mic,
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
  Volume2,
  VolumeX,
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
  clear_all_conversations: { id: string; quizActive: boolean } | null
  sign_out_requested: string | null
  persist_signal: {
    id: string
    quizInternalIndices: number[]
  } | null
  quiz_context: { id: string; baselines: number[] } | null
  voice_session_requested: { id: string } | null
  voice_transcript: {
    id: string
    role: "user" | "assistant"
    text: string
  } | null
  read_aloud_requested: {
    id: string
    text: string
  } | null
}

export type CampusMateDataShape = {
  messages: ChatMessage[]
  profileName: string
  college: string
  modelName: string
  conversations: ConversationSummary[]
  activeConversationId: string | null
  pending: boolean
  voiceClientSecret: string | null
  voiceRequestId: string | null
  readAloudAudio: string | null
  readAloudRequestId: string | null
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
                <span className="markdown-bullet">â€¢</span>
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

function pcm16ToBase64(input: Float32Array, inputSampleRate: number) {
  const targetRate = 16000
  const ratio = inputSampleRate / targetRate
  const outputLength = Math.max(1, Math.round(input.length / ratio))
  const output = new Int16Array(outputLength)

  for (let i = 0; i < outputLength; i += 1) {
    const sourceIndex = Math.min(input.length - 1, Math.floor(i * ratio))
    const sample = Math.max(-1, Math.min(1, input[sourceIndex] || 0))
    output[i] = sample < 0 ? sample * 0x8000 : sample * 0x7fff
  }

  const bytes = new Uint8Array(output.buffer)
  let binary = ""
  const chunkSize = 0x8000
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize))
  }
  return btoa(binary)
}

function base64ToBytes(base64: string) {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

function clearVoicePlayback(
  context: AudioContext | null,
  sources: Set<AudioBufferSourceNode>,
) {
  for (const source of sources) {
    try {
      source.stop()
    } catch {}
    try {
      source.disconnect()
    } catch {}
  }
  sources.clear()
  if (context) {
    context.suspend().catch(() => {})
    context.resume().catch(() => {})
  }
}

const CampusMate = ({
  messages,
  profileName,
  college,
  modelName,
  conversations,
  activeConversationId,
  pending,
  voiceClientSecret,
  voiceRequestId,
  readAloudAudio,
  readAloudRequestId,
  setStateValue,
  setTriggerValue,
}: CampusMateProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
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
  const [readAloudIndex, setReadAloudIndex] = useState<number | null>(null)
  const [readAloudPaused, setReadAloudPaused] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [voiceModeOpen, setVoiceModeOpen] = useState(false)
  const [voiceStatus, setVoiceStatus] = useState<"idle" | "connecting" | "listening" | "thinking" | "speaking">("idle")
  const [voiceError, setVoiceError] = useState<string | null>(null)
  const [localVoiceMessages, setLocalVoiceMessages] = useState<ChatMessage[]>([])
  const voiceSocketRef = useRef<WebSocket | null>(null)
  const voiceSetupCompleteRef = useRef(false)
  const voiceReadyForMicRef = useRef(false)
  const voiceStreamRef = useRef<MediaStream | null>(null)
  const voiceInputContextRef = useRef<AudioContext | null>(null)
  const voiceProcessorRef = useRef<ScriptProcessorNode | null>(null)
  const voicePlaybackContextRef = useRef<AudioContext | null>(null)
  const voicePlaybackSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set())
  const voicePlaybackCursorRef = useRef(0)
  const voiceConnectRequestRef = useRef<string | null>(null)
  const voiceSecretRef = useRef<string | null>(null)
  const voiceUserTranscriptRef = useRef("")
  const voiceAssistantTranscriptRef = useRef("")
  const voiceTurnIdRef = useRef(0)
  const voiceUserEmittedTurnRef = useRef(0)
  const voiceAssistantEmittedTurnRef = useRef(0)
  const readAloudAudioRef = useRef<HTMLAudioElement | null>(null)
  const readAloudRequestRef = useRef<string | null>(null)
  const readAloudTextRef = useRef<string>("")
  const readAloudIndexRef = useRef<number | null>(null)
  const speechRecognitionRef = useRef<any>(null)
  const voiceInputWantActiveRef = useRef(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [confirmClearAll, setConfirmClearAll] = useState(false)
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

  const stopVoiceMode = () => {
    // Stop browser speech-recognition voice input (primary voice mode).
    voiceInputWantActiveRef.current = false
    try {
      speechRecognitionRef.current?.stop?.()
    } catch {}
    speechRecognitionRef.current = null

    // Legacy Gemini Live cleanup (kept for compatibility; not used by voice input).
    try {
      voiceSocketRef.current?.close(1000, "user stopped")
    } catch {}

    try {
      voiceProcessorRef.current?.disconnect()
    } catch {}

    voiceProcessorRef.current = null
    voiceSocketRef.current = null

    voiceStreamRef.current?.getTracks().forEach((track) => track.stop())
    voiceStreamRef.current = null

    try {
      voiceInputContextRef.current?.close()
    } catch {}
    voiceInputContextRef.current = null

    clearVoicePlayback(
      voicePlaybackContextRef.current,
      voicePlaybackSourcesRef.current,
    )
    try {
      voicePlaybackContextRef.current?.close()
    } catch {}
    voicePlaybackContextRef.current = null
    voicePlaybackCursorRef.current = 0

    voiceSecretRef.current = null
    voiceReadyForMicRef.current = false
    voiceConnectRequestRef.current = null
    voiceUserTranscriptRef.current = ""
    voiceAssistantTranscriptRef.current = ""

    setVoiceModeOpen(false)
    setVoiceStatus("idle")
    setVoiceError(null)
  }

  const requestVoiceMode = () => {
    // Voice mode = speech-to-text input for normal chat (no auto TTS response).
    if (voiceModeOpen) {
      stopVoiceMode()
      return
    }
    if (isProcessing) return
    setAttachmentMenuOpen(false)
    setVoiceError(null)

    const SpeechRecognitionCtor =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognitionCtor) {
      setVoiceError("Voice input is not supported in this browser. Use Chrome/Edge.")
      setVoiceModeOpen(true)
      setVoiceStatus("idle")
      return
    }

    try {
      const recognition = new SpeechRecognitionCtor()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = "en-US"
      speechRecognitionRef.current = recognition
      voiceInputWantActiveRef.current = true
      setVoiceModeOpen(true)
      setVoiceStatus("listening")

      let finalText = ""
      recognition.onresult = (event: any) => {
        let interim = ""
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const res = event.results[i]
          const txt = res?.[0]?.transcript || ""
          if (res.isFinal) finalText += txt + " "
          else interim += txt
        }
        // Show interim/final text in the composer so user sees what's heard.
        const combined = (finalText + interim).trim()
        if (combined) setInput(combined)

        // When we get a final segment, submit it as a normal chat message.
        const finalTrimmed = finalText.trim()
        if (finalTrimmed) {
          finalText = ""
          setInput("")
          setVoiceStatus("thinking")
          // Send through normal chat pipeline (text response only).
          sendPrompt(finalTrimmed)
        }
      }

      recognition.onerror = (event: any) => {
        const code = event?.error
        if (code === "no-speech" || code === "aborted") return
        setVoiceError(
          code === "not-allowed"
            ? "Microphone permission was denied."
            : "Voice input error. Please try again.",
        )
        setVoiceStatus("idle")
      }

      recognition.onend = () => {
        // Keep listening for consecutive questions unless user stopped it.
        if (!voiceInputWantActiveRef.current) {
          setVoiceStatus("idle")
          return
        }
        if (isProcessing) {
          // Will restart after processing finishes via effect below.
          setVoiceStatus("listening")
          return
        }
        try {
          recognition.start()
          setVoiceStatus("listening")
        } catch {
          // If restart fails, keep overlay open so user can tap again.
          setVoiceStatus("idle")
        }
      }

      recognition.start()
    } catch {
      setVoiceError("Could not start voice input. Please try again.")
      setVoiceStatus("idle")
    }
  }

  useEffect(() => {
    if (!voiceModeOpen) return
    // Only used by legacy Gemini Live voice sessions (not voice-input mode).
    if (voiceInputWantActiveRef.current) return
    if (!voiceConnectRequestRef.current) return
    if (voiceConnectRequestRef.current !== voiceRequestId) return

    if (!voiceClientSecret) {
      const timeout = window.setTimeout(() => {
        if (voiceConnectRequestRef.current === voiceRequestId) {
          setVoiceError("Gemini Live could not be started. Please try Voice Mode again.")
          setVoiceStatus("idle")
        }
      }, 8000)
      return () => window.clearTimeout(timeout)
    }

    if (voiceSecretRef.current === voiceClientSecret) return

    let cancelled = false

    const connect = async () => {
      try {
        voiceSecretRef.current = voiceClientSecret

        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        })
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop())
          return
        }
        voiceStreamRef.current = stream

        const playback = voicePlaybackContextRef.current ?? new AudioContext({ sampleRate: 24000 })
        voicePlaybackContextRef.current = playback
        await playback.resume()

        const socket = new WebSocket(
          `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(voiceClientSecret)}`,
        )
        voiceSocketRef.current = socket

        socket.onopen = () => {
          if (cancelled) return

          voiceSetupCompleteRef.current = false
          voiceReadyForMicRef.current = false

          socket.send(JSON.stringify({
            setup: {
              model: "models/gemini-3.8-live",
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: {
                      voiceName: "Kore",
                    },
                  },
                },
              },
              systemInstruction: {
                parts: [{
                  text: `You are CampusMate AI, a friendly college study buddy for ${profileName} at ${college}. Speak naturally, warmly, and concisely. Help with studying, programming, AI/ML, projects, exams, and college questions. This is a live voice conversation. Answer directly instead of describing what you would say. Do not mention internal system details or API details.`,
                }],
              },
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              realtimeInputConfig: {
                automaticActivityDetection: {
                  disabled: false,
                  prefixPaddingMs: 120,
                  silenceDurationMs: 650,
                },
              },
            },
          }))
        }

        // Serialize frame handling so async Blob decoding cannot reorder messages.
        // The queue is per-connection (local to this socket) and failures are
        // contained so one bad frame does not block later frames.
        let voiceMessageQueue: Promise<void> = Promise.resolve()
        socket.onmessage = (event) => {
          voiceMessageQueue = voiceMessageQueue
            .then(async () => {
              let raw = event.data
              if (raw instanceof Blob) {
                raw = await raw.text()
              } else if (raw instanceof ArrayBuffer) {
                raw = new TextDecoder().decode(raw)
              }
              const message = JSON.parse(raw as string)

              if (message.setupComplete) {
                voiceSetupCompleteRef.current = true
                setVoiceStatus("thinking")

                // Use an explicit clientContent turn for the bootstrap.
                // realtimeInput is a continuous stream and does not explicitly
                // end the turn; waiting for turnComplete there can deadlock the
                // session before the microphone is enabled.
                voiceSocketRef.current?.send(JSON.stringify({
                  clientContent: {
                    turns: [{
                      role: "user",
                      parts: [{
                        text: "Say a brief friendly hello to the user.",
                      }],
                    }],
                    turnComplete: true,
                  },
                }))
                return
              }

              const serverContent = message.serverContent

              if (serverContent?.interrupted) {
                // Interrupted/barge-in: stop audio. Drop any unfinished assistant
                // transcript so we don't persist a partial answer.
                voiceAssistantTranscriptRef.current = ""
                clearVoicePlayback(
                  voicePlaybackContextRef.current,
                  voicePlaybackSourcesRef.current,
                )
                voicePlaybackCursorRef.current = 0
                setVoiceStatus("listening")
                return
              }

              if (serverContent?.modelTurn?.parts) {
                for (const part of serverContent.modelTurn.parts) {
                  const audioData = part?.inlineData?.data
                  if (!audioData) continue

                  const bytes = base64ToBytes(audioData)
                  const sampleCount = Math.floor(bytes.byteLength / 2)
                  if (sampleCount <= 0) continue

                  const view = new DataView(bytes.buffer, bytes.byteOffset, sampleCount * 2)
                  const audioBuffer = voicePlaybackContextRef.current?.createBuffer(
                    1,
                    sampleCount,
                    24000,
                  )
                  if (!audioBuffer) continue

                  const channelData = audioBuffer.getChannelData(0)
                  for (let i = 0; i < sampleCount; i += 1) {
                    channelData[i] = view.getInt16(i * 2, true) / 32768
                  }

                  const playbackContext = voicePlaybackContextRef.current
                  if (!playbackContext) continue

                  const source = playbackContext.createBufferSource()
                  source.buffer = audioBuffer
                  source.connect(playbackContext.destination)
                  voicePlaybackSourcesRef.current.add(source)

                  const now = playbackContext.currentTime
                  const startAt = Math.max(now + 0.02, voicePlaybackCursorRef.current)
                  source.start(startAt)
                  voicePlaybackCursorRef.current = startAt + audioBuffer.duration
                  setVoiceStatus("speaking")

                  source.onended = () => {
                    voicePlaybackSourcesRef.current.delete(source)
                    try {
                      source.disconnect()
                    } catch {}
                  }
                }
              }

              const inputText = serverContent?.inputTranscription?.text
              if (typeof inputText === "string" && inputText.trim()) {
                if (voiceUserTranscriptRef.current && !voiceUserTranscriptRef.current.endsWith(" ") && !inputText.startsWith(" ")) {
                  voiceUserTranscriptRef.current += " "
                }
                voiceUserTranscriptRef.current += inputText
                setVoiceStatus("thinking")
              }

              const outputText = serverContent?.outputTranscription?.text
              const hasOutputAudio = Boolean(serverContent?.modelTurn?.parts?.some((p: any) => p?.inlineData?.data))
              if (typeof outputText === "string" && outputText.trim()) {
                if (voiceAssistantTranscriptRef.current && !voiceAssistantTranscriptRef.current.endsWith(" ") && !outputText.startsWith(" ")) {
                  voiceAssistantTranscriptRef.current += " "
                }
                voiceAssistantTranscriptRef.current += outputText
              }

              // Emit the user's transcript as soon as the model starts responding,
              // so the chat shows the question before/during the spoken answer.
              const assistantStarted = Boolean(
                (typeof outputText === "string" && outputText.trim()) || hasOutputAudio
              )
              if (assistantStarted) {
                const pendingUser = voiceUserTranscriptRef.current.trim()
                if (pendingUser && voiceUserEmittedTurnRef.current !== voiceTurnIdRef.current + 1) {
                  const turnId = voiceTurnIdRef.current + 1
                  voiceUserEmittedTurnRef.current = turnId
                  const id = `voice-user-${turnId}-${Date.now()}`
                  setLocalVoiceMessages((prev) => [...prev, { role: "user", content: pendingUser }])
                  setTriggerValue("voice_transcript", { id, role: "user", text: pendingUser })
                  voiceUserTranscriptRef.current = ""
                }
              }

              if (serverContent?.turnComplete) {
                const turnId = ++voiceTurnIdRef.current
                const userText = voiceUserTranscriptRef.current.trim()
                const assistantText = voiceAssistantTranscriptRef.current.trim()

                if (userText && voiceUserEmittedTurnRef.current !== turnId) {
                  voiceUserEmittedTurnRef.current = turnId
                  const id = `voice-user-${turnId}-${Date.now()}`
                  setLocalVoiceMessages((prev) => [...prev, { role: "user", content: userText }])
                  setTriggerValue("voice_transcript", { id, role: "user", text: userText })
                }
                if (assistantText && voiceAssistantEmittedTurnRef.current !== turnId) {
                  voiceAssistantEmittedTurnRef.current = turnId
                  const id = `voice-assistant-${turnId}-${Date.now()}`
                  setLocalVoiceMessages((prev) => [...prev, { role: "assistant", content: assistantText }])
                  setTriggerValue("voice_transcript", { id, role: "assistant", text: assistantText })
                }

                voiceUserTranscriptRef.current = ""
                voiceAssistantTranscriptRef.current = ""
                voiceReadyForMicRef.current = true
                setVoiceStatus("listening")
              }

              if (message.setupComplete) {
                setVoiceStatus("listening")
              }

              if (message.error) {
                setVoiceError(
                  message.error.message || "Gemini Live returned an error.",
                )
                setVoiceStatus("idle")
              }
            })
            .catch((err) => {
              // Do not log tokens/keys/audio/user content; log only safe context.
              const frameType = event.data instanceof Blob
                ? "blob"
                : event.data instanceof ArrayBuffer
                  ? "arraybuffer"
                  : typeof event.data
              console.warn("CampusMate voice: dropped malformed/unhandled frame", {
                frameType,
                error: err instanceof Error ? err.message : String(err),
              })
            })
        }

        socket.onerror = (event) => {
          if (cancelled) return
          console.error("CampusMate Gemini Live WebSocket error:", event)
          setVoiceError("Gemini Live WebSocket error. Open Chrome DevTools â†’ Console for the exact error.")
          setVoiceStatus("idle")
        }

        socket.onclose = (event) => {
          if (cancelled) return
          console.warn("CampusMate Gemini Live WebSocket closed:", event.code, event.reason)
          if (event.code !== 1000) {
            setVoiceError(
              event.reason || `Gemini Live connection closed (${event.code}).`,
            )
            setVoiceStatus("idle")
          }
        }

        const inputContext = new AudioContext()
        voiceInputContextRef.current = inputContext
        await inputContext.resume()

        const source = inputContext.createMediaStreamSource(stream)
        const processor = inputContext.createScriptProcessor(4096, 1, 1)
        const silentGain = inputContext.createGain()
        silentGain.gain.value = 0

        processor.onaudioprocess = (audioEvent) => {
          const currentSocket = voiceSocketRef.current
          if (
            !voiceSetupCompleteRef.current ||
            !voiceReadyForMicRef.current ||
            !currentSocket ||
            currentSocket.readyState !== WebSocket.OPEN
          ) return

          const inputData = audioEvent.inputBuffer.getChannelData(0)
          const pcmBase64 = pcm16ToBase64(inputData, inputContext.sampleRate)

          currentSocket.send(JSON.stringify({
            realtimeInput: {
              audio: {
                data: pcmBase64,
                mimeType: "audio/pcm;rate=16000",
              },
            },
          }))
        }

        source.connect(processor)
        processor.connect(silentGain)
        silentGain.connect(inputContext.destination)
        voiceProcessorRef.current = processor
      } catch (error) {
        if (cancelled) return
        console.error("CampusMate Gemini Live voice error:", error)
        setVoiceError(
          error instanceof Error
            ? error.message
            : "Voice Mode could not start.",
        )
        setVoiceStatus("idle")
      }
    }

    void connect()

    return () => {
      cancelled = true
    }
  }, [voiceClientSecret, voiceModeOpen, voiceRequestId, profileName, college])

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
    clearAllConversations,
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

  /**
   * Delete every conversation for the signed-in account.
   *
   * Confirmed in the sidebar. Long-term memories are intentionally unaffected;
   * the trigger only reaches the conversation store.
   */
  const clearAllChats = () => {
    setInput("")
    setSearch("")
    setMode(null)
    setAttachedFile(null)
    quiz.clearRequests()
    clearAllConversations()
  }

  const requestSignOut = () => {
    // Handled by the Python host (clears session-scoped state then st.logout()).
    setTriggerValue("sign_out_requested", `${Date.now()}`)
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

  const cleanForSpeech = (text: string) =>
    text
      .replace(/```[\s\S]*?```/g, " Code block omitted. ")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\$\$[\s\S]*?\$\$/g, " mathematical expression. ")
      .replace(/\\\[[\s\S]*?\\\]/g, " mathematical expression. ")
      .replace(/\\\([\s\S]*?\\\)/g, " mathematical expression. ")
      .replace(/\$[^$]+\$/g, " mathematical expression. ")
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/__(.*?)__/g, "$1")
      .replace(/_(.*?)_/g, "$1")
      .replace(/^#{1,6}\s+/gm, "")
      .replace(/^\s*[-*]\s+/gm, "")
      .replace(/^\s*\d+\.\s+/gm, "")
      .replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, " ")
      .replace(/\s+/g, " ")
      .trim()

  const stopReadAloud = () => {
    try { window.speechSynthesis.cancel() } catch {}
    try { window.speechSynthesis.resume() } catch {}
    const a = readAloudAudioRef.current
    if (a) {
      try { a.pause() } catch {}
      try { a.currentTime = 0 } catch {}
      readAloudAudioRef.current = null
    }
    readAloudRequestRef.current = null
    readAloudIndexRef.current = null
    setReadAloudPaused(false)
    setReadAloudIndex(null)
  }

  const speakWithBrowserTts = (spoken: string, index: number) => {
    if (!("speechSynthesis" in window)) {
      window.alert("Read Aloud is not supported in this browser.")
      return
    }
    window.speechSynthesis.cancel()
    window.speechSynthesis.resume()
    const utterance = new SpeechSynthesisUtterance(spoken)
    const voices = window.speechSynthesis.getVoices()
    const preferredVoice =
      voices.find((voice) => /Aria.*Natural/i.test(voice.name)) ||
      voices.find((voice) => /Jenny.*Natural/i.test(voice.name)) ||
      voices.find((voice) => /Ava.*Natural/i.test(voice.name)) ||
      voices.find((voice) => /Microsoft.*Aria/i.test(voice.name)) ||
      voices.find((voice) => /Microsoft.*Jenny/i.test(voice.name)) ||
      voices.find((voice) => /Microsoft.*Ava/i.test(voice.name)) ||
      voices.find((voice) => /Google US English/i.test(voice.name)) ||
      voices.find((voice) => /^en[-_]US/i.test(voice.lang)) ||
      voices.find((voice) => /^en[-_]/i.test(voice.lang))
    if (preferredVoice) utterance.voice = preferredVoice
    utterance.rate = 0.95
    utterance.pitch = 1.0
    utterance.volume = 0.95
    utterance.onstart = () => { setReadAloudIndex(index); setReadAloudPaused(false) }
    utterance.onend = () => { setReadAloudIndex(null); setReadAloudPaused(false) }
    utterance.onerror = () => { setReadAloudIndex(null); setReadAloudPaused(false) }
    setReadAloudIndex(index)
    setReadAloudPaused(false)
    window.speechSynthesis.speak(utterance)
  }

  const readAloud = (text: string, index: number) => {
    if (readAloudIndex === index) {
      const a = readAloudAudioRef.current
      if (a) {
        if (a.paused) {
          void a.play().catch(() => {})
          setReadAloudPaused(false)
        } else {
          a.pause()
          setReadAloudPaused(true)
        }
        return
      }
      // Browser TTS fallback: pause/resume if supported, else stop.
      if ("speechSynthesis" in window) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume()
          setReadAloudPaused(false)
        } else if (window.speechSynthesis.speaking) {
          window.speechSynthesis.pause()
          setReadAloudPaused(true)
        } else {
          stopReadAloud()
        }
        return
      }
      stopReadAloud()
      return
    }

    stopReadAloud()
    const spoken = cleanForSpeech(text)
    if (!spoken) return

    // Request high-quality Gemini TTS from backend; fall back to browser TTS.
    const requestId = `ra-${Date.now()}-${Math.random().toString(36).slice(2)}`
    readAloudRequestRef.current = requestId
    readAloudTextRef.current = spoken
    readAloudIndexRef.current = index
    setReadAloudPaused(false)
    setReadAloudIndex(index)
    setTriggerValue("read_aloud_requested", { id: requestId, text: spoken })
  }

  const regenerate = (index: number) => {
    const previousUser = [...messages.slice(0, index)]
      .reverse()
      .find((m) => m.role === "user")

    if (previousUser) {
      sendPrompt(previousUser.content)
    }
  }

  useEffect(() => {
    setLocalVoiceMessages([])
  }, [activeConversationId])

  useEffect(() => {
    if (!voiceModeOpen || !voiceInputWantActiveRef.current) return
    if (isProcessing) return
    const rec = speechRecognitionRef.current
    if (!rec) return
    try {
      rec.start()
      setVoiceStatus("listening")
    } catch {
      // already started / not ready; onend will handle retries
    }
  }, [isProcessing, voiceModeOpen])

  useEffect(() => {
    if (!readAloudRequestId || !readAloudRequestRef.current) return
    if (readAloudRequestId !== readAloudRequestRef.current) return
    const spoken = readAloudTextRef.current
    const activeIndex = readAloudIndexRef.current ?? 0
    readAloudRequestRef.current = null

    if (readAloudAudio) {
      try {
        const audio = new Audio(`data:audio/wav;base64,${readAloudAudio}`)
        readAloudAudioRef.current = audio
        audio.onended = () => {
          if (readAloudAudioRef.current === audio) {
            readAloudAudioRef.current = null
            readAloudIndexRef.current = null
            setReadAloudIndex(null)
            setReadAloudPaused(false)
          }
        }
        audio.onerror = () => {
          if (readAloudAudioRef.current === audio) {
            readAloudAudioRef.current = null
          }
          setReadAloudPaused(false)
          if (spoken) speakWithBrowserTts(spoken, activeIndex)
        }
        setReadAloudPaused(false)
        void audio.play().catch(() => {
          if (readAloudAudioRef.current === audio) readAloudAudioRef.current = null
          setReadAloudPaused(false)
          if (spoken) speakWithBrowserTts(spoken, activeIndex)
        })
        return
      } catch {
        // fall through to browser TTS
      }
    }

    if (spoken) speakWithBrowserTts(spoken, activeIndex)
  }, [readAloudAudio, readAloudRequestId])

  useEffect(() => {
    if (localVoiceMessages.length === 0) return
    setLocalVoiceMessages((prev) =>
      prev.filter((lm) => !messages.some((m) => m.role === lm.role && m.content === lm.content)),
    )
  }, [messages, localVoiceMessages.length])

  const mergedMessages = useMemo(() => {
    if (localVoiceMessages.length === 0) return messages
    const missing = localVoiceMessages.filter(
      (lm) => !messages.some((m) => m.role === lm.role && m.content === lm.content),
    )
    return missing.length > 0 ? [...messages, ...missing] : messages
  }, [messages, localVoiceMessages])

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
        mergedMessages.filter(
          (message) => message.kind !== "quiz_internal"
        ),
        quiz.requests
      ),
    [mergedMessages, quiz.requests]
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

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel()
    }
  }, [])

  return (
    <div className={cn("campusmate-shell", theme)}>
      <style>{`
        /* CampusMate polish pass: restrained, product-like, not over-designed. */
        .campusmate-shell {
          --cm-accent: #8b5cf6;
          --cm-accent-soft: rgba(139, 92, 246, .12);
          --cm-drawer: rgba(13, 13, 18, .985);
          --cm-drawer-border: rgba(255,255,255,.09);
        }

        .campusmate-shell .sidebar-backdrop {
          position: fixed;
          inset: 0;
          z-index: 49;
          border: 0;
          padding: 0;
          background: rgba(0,0,0,.42);
          backdrop-filter: blur(3px);
          cursor: pointer;
        }

        .campusmate-shell .sidebar {
          position: fixed !important;
          inset: 0 auto 0 0;
          z-index: 50;
          width: min(330px, 88vw) !important;
          min-width: 0 !important;
          transform: translateX(0);
          background: var(--cm-drawer) !important;
          border-right: 1px solid var(--cm-drawer-border);
          box-shadow: 18px 0 55px rgba(0,0,0,.24);
          transition: transform .24s ease, box-shadow .24s ease;
          overflow: hidden;
        }

        .campusmate-shell .sidebar.sidebar-collapsed {
          width: min(330px, 88vw) !important;
          transform: translateX(-105%);
          min-width: 0 !important;
          border-right-color: transparent;
          box-shadow: none;
          overflow: hidden;
        }

        .campusmate-shell .main-panel {
          width: 100% !important;
          margin-left: 0 !important;
          min-width: 0;
        }

        .campusmate-shell .mobile-menu {
          display: inline-flex !important;
        }

        .campusmate-shell .topbar {
          padding-left: clamp(16px, 3vw, 30px);
          padding-right: clamp(16px, 3vw, 30px);
          border-bottom: 1px solid rgba(255,255,255,.055);
        }

        .campusmate-shell .topbar-left > span:first-of-type {
          font-weight: 650;
          letter-spacing: -.01em;
        }

        .campusmate-shell .icon-button,
        .campusmate-shell .attach-button {
          transition: background .18s ease, border-color .18s ease, transform .18s ease;
        }

        .campusmate-shell .icon-button:hover,
        .campusmate-shell .attach-button:hover {
          transform: translateY(-1px);
        }

        .campusmate-shell .sidebar-top {
          padding: 22px 18px 16px;
        }

        .campusmate-shell .new-chat {
          margin-left: 18px;
          margin-right: 18px;
          width: calc(100% - 36px);
          box-shadow: 0 8px 24px rgba(139,92,246,.12);
        }

        .campusmate-shell .search-box {
          margin-left: 18px;
          margin-right: 18px;
        }

        .campusmate-shell .side-section {
          padding-left: 18px;
          padding-right: 18px;
        }

        .campusmate-shell .section-label {
          letter-spacing: .12em;
          font-size: 10px;
          opacity: .55;
        }

        .campusmate-shell .side-link {
          border-radius: 10px;
          transition: background .18s ease, color .18s ease, transform .18s ease;
        }

        .campusmate-shell .side-link:hover {
          transform: translateX(2px);
          background: rgba(255,255,255,.045);
        }

        .campusmate-shell .side-link.active {
          background: var(--cm-accent-soft);
        }

        .campusmate-shell .message-row {
          max-width: 920px;
          margin-left: auto;
          margin-right: auto;
        }

        .campusmate-shell .message-actions {
          opacity: .72;
          transition: opacity .18s ease;
        }

        .campusmate-shell .message-row:hover .message-actions {
          opacity: 1;
        }

        .campusmate-shell .message-actions button {
          border-radius: 7px;
          transition: background .16s ease, color .16s ease;
        }

        .campusmate-shell .message-actions button:hover {
          background: rgba(139,92,246,.10);
          color: var(--cm-accent);
        }

        .campusmate-shell .welcome {
          max-width: 820px;
        }

        .campusmate-shell .example-card {
          transition: transform .18s ease, border-color .18s ease, background .18s ease;
        }

        .campusmate-shell .example-card:hover {
          transform: translateY(-2px);
          border-color: rgba(139,92,246,.28);
          background: rgba(139,92,246,.055);
        }

        .campusmate-shell .composer {
          border-color: rgba(255,255,255,.10);
          box-shadow: 0 12px 40px rgba(0,0,0,.16);
        }

        @media (max-width: 700px) {
          .campusmate-shell .sidebar {
            width: min(310px, 86vw) !important;
          }

          .campusmate-shell .model-pill {
            display: none;
          }

          .campusmate-shell .profile-pill {
            padding: 0;
            border: 0;
            background: transparent;
          }

          .campusmate-shell .profile-pill {
            font-size: 0;
          }

          .campusmate-shell .profile-pill .mini-avatar {
            font-size: 13px;
          }

          .campusmate-shell .message-row {
            max-width: none;
          }

          .campusmate-shell .message-actions {
            opacity: 1;
            flex-wrap: wrap;
          }

          .campusmate-shell .message-actions button {
            min-height: 30px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .campusmate-shell *,
          .campusmate-shell *::before,
          .campusmate-shell *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <AnimatePresence>
        {sidebarOpen && (
          <motion.button
            type="button"
            className="sidebar-backdrop"
            aria-label="Close sidebar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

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
                onDelete={deleteConversation}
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

              {/*
                Delete all conversations is a separate, heavier action. It is
                confirmed explicitly and only clears chat history; long-term
                memories are never touched.
              */}
              {confirmClearAll ? (
                <div className="clear-confirm">
                  <p>
                    Delete all conversations? Long-term memories are kept.
                    This cannot be undone.
                  </p>

                  <div className="clear-confirm-actions">
                    <button
                      className="clear-confirm-cancel"
                      onClick={() => setConfirmClearAll(false)}
                    >
                      Cancel
                    </button>

                    <button
                      className="clear-confirm-accept"
                      onClick={() => {
                        setConfirmClearAll(false)
                        clearAllChats()
                      }}
                    >
                      Delete all
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className="side-link"
                  onClick={() => setConfirmClearAll(true)}
                  disabled={switchLocked || conversations.length === 0}
                >
                  <Trash2 size={16} />
                  <span>Delete all chats</span>
                </button>
              )}

              <button
                className="side-link"
                onClick={() => setSettingsOpen(true)}
              >
                <Settings2 size={16} />
                <span>Settings</span>
              </button>

              <button
                className="side-link sign-out-link"
                onClick={requestSignOut}
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut size={16} />
                <span>Sign out</span>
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
                    GitHub â†—
                  </a>

                  <a
                    href="https://linkedin.com/in/syed-sufiyaan-609ab6436"
                    target="_blank"
                    rel="noreferrer"
                    className="profile-link"
                  >
                    LinkedIn â†—
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {voiceModeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 100,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(7, 7, 10, 0.92)",
              backdropFilter: "blur(18px)",
            }}
          >
            <div
              style={{
                width: "min(92vw, 430px)",
                textAlign: "center",
                color: "white",
                padding: "32px 24px",
              }}
            >
              <div
                style={{
                  width: 150,
                  height: 150,
                  margin: "0 auto 28px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 35% 30%, #c4b5fd, #7c3aed 45%, #312e81 75%, #111827)",
                  boxShadow: voiceStatus === "speaking"
                    ? "0 0 70px rgba(139,92,246,.65)"
                    : "0 0 40px rgba(139,92,246,.35)",
                  transform: voiceStatus === "listening" ? "scale(1.04)" : "scale(1)",
                  transition: "transform .25s ease, box-shadow .25s ease",
                }}
              />
              <div style={{ fontSize: 25, fontWeight: 700, marginBottom: 8 }}>CampusMate Voice</div>
              <div style={{ opacity: .72, fontSize: 15, minHeight: 22 }}>
                {voiceStatus === "connecting" && "Connectingâ€¦"}
                {voiceStatus === "listening" && "Listeningâ€¦"}
                {voiceStatus === "thinking" && "Thinkingâ€¦"}
                {voiceStatus === "speaking" && "Speakingâ€¦"}
                {voiceStatus === "idle" && (voiceError ? "Voice session stopped" : "Ready")}
              </div>
              {voiceError && (
                <div style={{ marginTop: 16, color: "#fca5a5", fontSize: 13, lineHeight: 1.5 }}>
                  {voiceError}
                </div>
              )}
              <button
                type="button"
                onClick={stopVoiceMode}
                style={{
                  marginTop: 30,
                  width: 62,
                  height: 62,
                  borderRadius: "50%",
                  border: "none",
                  background: "#ef4444",
                  color: "white",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 10px 30px rgba(239,68,68,.35)",
                }}
                aria-label="Stop Voice Mode"
              >
                <X size={25} />
              </button>
            </div>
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

            <button
              className="icon-button"
              onClick={requestSignOut}
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut size={17} />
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
                              readAloud(message.content, index)
                            }
                            aria-label={
                              readAloudIndex === index
                                ? (readAloudPaused ? "Resume reading aloud" : "Pause reading aloud")
                                : "Read response aloud"
                            }
                            title={
                              readAloudIndex === index
                                ? (readAloudPaused ? "Resume" : "Pause")
                                : "Read aloud"
                            }
                          >
                            {readAloudIndex === index ? (
                              readAloudPaused ? <Volume2 size={13} /> : <VolumeX size={13} />
                            ) : (
                              <Volume2 size={13} />
                            )}
                            {readAloudIndex === index
                              ? (readAloudPaused ? "Resume" : "Pause")
                              : "Read aloud"}
                          </button>
                          {readAloudIndex === index && (
                            <button
                              onClick={stopReadAloud}
                              aria-label="Stop reading aloud"
                              title="Stop"
                            >
                              <X size={13} />
                              Stop
                            </button>
                          )}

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

              <button
                type="button"
                className="attach-button"
                onClick={requestVoiceMode}
                disabled={isProcessing}
                aria-label="Start CampusMate Voice Mode"
                title="CampusMate Voice Mode"
              >
                <Mic size={18} />
              </button>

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


