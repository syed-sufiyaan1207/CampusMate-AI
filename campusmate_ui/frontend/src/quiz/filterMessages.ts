import type { QuizRequest, QuizSourceMessage } from "./types"

/**
 * A quiz request occupies two consecutive entries: the prompt we generated at
 * `baseline`, and the assistant reply that follows it.
 *
 * The association is only trusted when the entry at `baseline` is still a user
 * message whose content is byte-identical to the prompt we generated. If the
 * transcript shifted (for example after a chat clear) the check fails and
 * nothing is hidden, so a real conversation is never swallowed.
 */
export function isInternalQuizMessage(
  messages: QuizSourceMessage[],
  requests: QuizRequest[],
  index: number
) {
  return requests.some((request) => {
    if (index !== request.baseline && index !== request.baseline + 1) {
      return false
    }

    const promptMessage = messages[request.baseline]

    return (
      promptMessage !== undefined &&
      promptMessage.role === "user" &&
      promptMessage.content === request.prompt
    )
  })
}

export function filterInternalQuizMessages<T extends QuizSourceMessage>(
  messages: T[],
  requests: QuizRequest[]
): T[] {
  if (requests.length === 0) return messages

  return messages.filter(
    (_, index) => !isInternalQuizMessage(messages, requests, index)
  )
}
