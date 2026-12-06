/**
 * V3 Chat History - shared types.
 *
 * The message shape is the one `backend.py` already understands. It reads
 * `message["role"]` and `message["content"]` unconditionally, so those two
 * fields must never be renamed or reshaped. Everything else is additive and
 * optional, which keeps a restored transcript a drop-in for the existing
 * Gemini request path.
 */

export type MessageKind = "chat" | "quiz_internal";

/**
 * A single transcript entry.
 *
 * `id` is stable and server-generated, which is what allows the UI to use real
 * message keys instead of array indices (indices change the moment the active
 * conversation changes).
 *
 * `kind === "quiz_internal"` marks the request/response pair produced by a
 * Study Mode quiz generation round. Those messages are never rendered and are
 * never sent to Gemini, and the marking survives a refresh because it is
 * persisted rather than recomputed in the browser.
 */
export type ChatMessage = {
  id?: string
  role: "user" | "assistant"
  content: string
  ts?: number
  kind?: MessageKind
  attachments?: AttachmentMeta[]
};

/**
 * Attachment metadata only.
 *
 * The file body is never stored. It is handed to Gemini for the current
 * request and then discarded; persisting it would mean writing uploaded
 * documents into the history database.
 */
export type AttachmentMeta = {
  name: string
  type: string
  size: number
};

/** Sidebar metadata for one conversation. Never includes message bodies. */
export type ConversationSummary = {
  id: string
  title: string
  preview: string
  createdAt: number
  updatedAt: number
  messageCount: number
};

/** Payload sent to Python when the user switches conversation. */
export type OpenConversationSignal = {
  id: string
  quizActive: boolean
}

/** Payload sent to Python when the user starts a clean chat. */
export type NewConversationSignal = {
  id: string
  quizActive: boolean
}

/** Payload sent to Python when a conversation is deleted. */
export type DeleteConversationSignal = {
  id: string
  quizActive: boolean
}

/** Payload sent to Python when every conversation is deleted. */
export type ClearAllConversationsSignal = {
  id: string
  quizActive: boolean
}

/**
 * Completion signal carrying which message indices belong to a quiz
 * generation round. Only the browser knows this, because only the browser
 * holds the live quiz session, so it is reported up and stamped server-side
 * rather than guessed from message text.
 */
export type PersistSignal = {
  id: string
  quizInternalIndices: number[]
}

/**
 * The conversation-related subset of the component's trigger setter.
 *
 * `setTriggerValue` is typed by the Streamlit component library against the
 * full state shape, which is wider than the four keys this module writes, so
 * passing it directly fails parameter-variance checking. The single cast is
 * made once in CampusMate.tsx; this type documents exactly which keys are
 * reachable from here.
 */
export type ConversationTriggerName =
  | "open_conversation"
  | "new_conversation"
  | "delete_conversation"
  | "clear_all_conversations"
  | "submitted_prompt"
  | "persist_signal"

export type ConversationTriggerValue =
  | OpenConversationSignal
  | NewConversationSignal
  | DeleteConversationSignal
  | ClearAllConversationsSignal
  | PersistSignal
  | {
      id: string
      text: string
      file_name: string | null
      file_data: string | null
      file_type: string | null
    }

export type TriggerSetter = (
  name: ConversationTriggerName,
  value: ConversationTriggerValue
) => void
