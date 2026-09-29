/**
 * V3 Chat History - the sidebar conversation list.
 *
 * Replaces the V2 "Recent" list, which was derived from the live transcript:
 * it showed the last seven user messages of the *current* chat and clicking one
 * only copied its text into the composer. V3 renders real conversations
 * instead - one row per stored conversation, showing its title, a short preview
 * of the opening question, and when it was last updated.
 *
 * Presentational only. All state changes are raised through callbacks so this
 * component never mutates anything by itself.
 */

import { MessageSquare } from "lucide-react"

import { cn } from "../lib/utils"
import { displayTitle, formatRelativeTime } from "./conversationTitle"
import type { ConversationSummary } from "./types"

type ConversationListProps = {
  conversations: ConversationSummary[]
  activeConversationId: string | null
  search: string
  now: number
  locked: boolean
  onOpen: (id: string) => void
}

export function ConversationList({
  conversations,
  activeConversationId,
  search,
  now,
  locked,
  onOpen,
}: ConversationListProps) {
  if (conversations.length === 0) {
    return (
      <div className="empty-history">
        {search.trim()
          ? `No conversations match "${search.trim()}".`
          : "Your conversations will appear here."}
      </div>
    )
  }

  return (
    <div className="history-list">
      {conversations.map((conversation) => {
        const isActive = conversation.id === activeConversationId

        return (
          <div
            key={conversation.id}
            className={cn("history-row", isActive && "active")}
          >
            <button
              type="button"
              className={cn(
                "history-item",
                isActive && "active"
              )}
              onClick={() => onOpen(conversation.id)}
              disabled={locked}
              aria-current={isActive ? "true" : undefined}
              title={displayTitle(conversation.title, 80)}
            >
              <span className="history-item-title">
                {displayTitle(conversation.title)}
              </span>

              <span className="history-item-meta">
                <MessageSquare size={11} />
                {formatRelativeTime(conversation.updatedAt, now)}
                {conversation.preview ? (
                  <span className="history-item-preview">
                    {conversation.preview}
                  </span>
                ) : null}
              </span>
            </button>
          </div>
        )
      })}
    </div>
  )
}

/** Shown while the conversation list is still empty on first paint. */
export function ConversationListSkeleton() {
  return (
    <div className="history-list" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <div className="history-row" key={index}>
          <div className="history-skeleton">
            <span className="history-skeleton-line" />
            <span className="history-skeleton-line short" />
          </div>
        </div>
      ))}
    </div>
  )
}
