/**
 * V3 Chat History - conversation lifecycle triggers.
 *
 * Every state change that matters is a request to Python, never a local
 * mutation. That is what keeps the transcript authoritative on the server and
 * makes a browser refresh lossless.
 *
 * Switching is refused while `locked` is true. The caller sets that when a
 * response is streaming or a fullscreen quiz is active, because swapping the
 * transcript mid-stream would route the assistant's chunks into the wrong
 * conversation.
 */

import { useCallback, useMemo } from "react"

import type {
  ConversationSummary,
  TriggerSetter,
} from "./types"
import { filterByTitle } from "./conversationTitle"

type UseConversationsArgs = {
  conversations: ConversationSummary[]
  activeConversationId: string | null
  search: string
  now: number
  locked: boolean
  quizActive: boolean
  setTriggerValue: TriggerSetter
}

export function useConversations({
  conversations,
  activeConversationId,
  search,
  now,
  locked,
  quizActive,
  setTriggerValue,
}: UseConversationsArgs) {
  const visible = useMemo(
    () => filterByTitle(conversations, search),
    [conversations, search]
  )

  const openConversation = useCallback(
    (id: string) => {
      if (locked || !id || id === activeConversationId) return
      setTriggerValue("open_conversation", { id, quizActive })
    },
    [locked, quizActive, activeConversationId, setTriggerValue]
  )

  const startNewConversation = useCallback(() => {
    if (locked) return
    setTriggerValue("new_conversation", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      quizActive,
    })
  }, [locked, quizActive, setTriggerValue])

  const deleteConversation = useCallback(
    (id: string) => {
      if (locked || !id) return
      setTriggerValue("delete_conversation", { id, quizActive })
    },
    [locked, quizActive, setTriggerValue]
  )

  const clearAllConversations = useCallback(() => {
    if (locked) return
    setTriggerValue("clear_all_conversations", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      quizActive,
    })
  }, [locked, quizActive, setTriggerValue])

  return {
    visibleConversations: visible,
    openConversation,
    startNewConversation,
    deleteConversation,
    clearAllConversations,
  }
}
