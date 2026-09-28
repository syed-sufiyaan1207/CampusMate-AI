export type QuizOption = {
  text: string
  isCorrect: boolean
}

export type QuizQuestion = {
  id: string
  text: string
  options: QuizOption[]
  explanation: string
}

export type QuizAnswer = {
  selectedIndex: number | null
  submitted: boolean
  correct: boolean
}

export type QuizPhase =
  | "idle"
  | "generating"
  | "active"
  | "results"
  | "error"

export type QuizSourceMessage = {
  role: "user" | "assistant"
  content: string
}

/**
 * Records one quiz-generation request so its own request/response pair can be
 * recognised later without inspecting message text for JSON or the sentinel.
 */
export type QuizRequest = {
  baseline: number
  prompt: string
}
