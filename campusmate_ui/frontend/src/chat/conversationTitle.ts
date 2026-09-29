/**
 * V3 Chat History - title display, search matching, and relative timestamps.
 *
 * Note on where titles come from: the authoritative title is derived in
 * Python (`conversation_store.derive_title`) and persisted, because Python is
 * the source of truth. The helpers here are display-side only. They must not
 * become a second, divergent implementation of title generation.
 */

import type { ConversationSummary } from "./types"

const MINUTE = 60 * 1000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/**
 * Last-resort guard for rendering. The server already truncates titles, so
 * this only protects against a malformed or hand-edited database row.
 */
export function displayTitle(title: string, maxChars = 60): string {
  const cleaned = (title ?? "").replace(/\s+/g, " ").trim()
  if (cleaned.length <= maxChars) return cleaned
  return cleaned.slice(0, maxChars - 1).trimEnd() + "…"
}

/** Case-insensitive title-only search, as specified for V3. */
export function matchesTitle(title: string, query: string): boolean {
  const needle = query.trim().toLowerCase()
  if (!needle) return true
  return (title ?? "").toLowerCase().includes(needle)
}

export function filterByTitle(
  conversations: ConversationSummary[],
  query: string
): ConversationSummary[] {
  if (!query.trim()) return conversations
  return conversations.filter((c) => matchesTitle(c.title, query))
}

/**
 * Compact relative time for the sidebar. Intentionally short so a row stays
 * one line in the narrow sidebar column.
 */
export function formatRelativeTime(timestamp: number, now: number): string {
  if (!timestamp || timestamp <= 0) return ""

  const delta = now - timestamp

  if (delta < MINUTE) return "now"
  if (delta < HOUR) return `${Math.floor(delta / MINUTE)}m`
  if (delta < DAY) return `${Math.floor(delta / HOUR)}h`

  const days = Math.floor(delta / DAY)
  if (days === 1) return "Yesterday"
  if (days < 7) return `${days}d`

  const date = new Date(timestamp)
  const sameYear = date.getFullYear() === new Date(now).getFullYear()

  return sameYear
    ? date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
      })
    : date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "2-digit",
      })
}
