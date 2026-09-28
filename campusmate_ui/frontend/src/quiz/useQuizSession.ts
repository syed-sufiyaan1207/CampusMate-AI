import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import { QUIZ_SENTINEL, buildQuizPrompt, parseQuiz } from "./parseQuiz"
import type {
  QuizAnswer,
  QuizPhase,
  QuizQuestion,
  QuizRequest,
  QuizSourceMessage,
} from "./types"

const GENERATION_TIMEOUT_MS = 60000

const GENERATION_ERROR =
  "CampusMate could not build a quiz for this topic. Please try again."

type QuizState = {
  phase: QuizPhase
  topic: string
  questions: QuizQuestion[]
  index: number
  answers: QuizAnswer[]
  error: string | null
  baseline: number
}

const initialState: QuizState = {
  phase: "idle",
  topic: "",
  questions: [],
  index: 0,
  answers: [],
  error: null,
  baseline: 0,
}

function createAnswers(count: number): QuizAnswer[] {
  return Array.from({ length: count }, () => ({
    selectedIndex: null,
    submitted: false,
    correct: false,
  }))
}

function findLatestAssistantMessage(
  messages: QuizSourceMessage[],
  baseline: number
) {
  for (let i = messages.length - 1; i > baseline; i -= 1) {
    if (messages[i]?.role === "assistant") return messages[i].content
  }

  return null
}

export function useQuizSession(send: (prompt: string) => void) {
  const [state, setState] = useState<QuizState>(initialState)

  /**
   * Quiz request/response pairs to keep out of the chat transcript. This is
   * deliberately separate from the quiz phase state so that closing the Study
   * Mode panel (reset) does not make already-hidden messages reappear.
   */
  const [requests, setRequests] = useState<QuizRequest[]>([])

  const stateRef = useRef(state)
  stateRef.current = state

  const sendRef = useRef(send)
  sendRef.current = send

  const latestResponseRef = useRef<string | null>(null)

  const finish = useCallback((source: string | null) => {
    const parsed = parseQuiz(source ?? "")

    if (!parsed || parsed.length === 0) {
      setState((current) => ({
        ...current,
        phase: "error",
        error: GENERATION_ERROR,
      }))

      return false
    }

    setState((current) => ({
      ...current,
      phase: "active",
      questions: parsed,
      answers: createAnswers(parsed.length),
      index: 0,
      error: null,
    }))

    return true
  }, [])

  const startQuiz = useCallback((topic: string, baseline: number) => {
    latestResponseRef.current = null

    const prompt = buildQuizPrompt(topic)

    setRequests((current) =>
      current.some((request) => request.baseline === baseline)
        ? current
        : [...current, { baseline, prompt }]
    )

    setState({
      phase: "generating",
      topic,
      questions: [],
      index: 0,
      answers: [],
      error: null,
      baseline,
    })

    sendRef.current(prompt)
  }, [])

  const sync = useCallback(
    (messages: QuizSourceMessage[]) => {
      const current = stateRef.current

      if (current.phase !== "generating") return

      const target = findLatestAssistantMessage(
        messages,
        current.baseline
      )

      if (target === null) return

      latestResponseRef.current = target

      if (target.includes(QUIZ_SENTINEL)) {
        finish(target)
      }
    },
    [finish]
  )

  useEffect(() => {
    if (state.phase !== "generating") return

    const handle = window.setTimeout(() => {
      if (stateRef.current.phase !== "generating") return

      if (latestResponseRef.current) {
        finish(latestResponseRef.current)
        return
      }

      setState((current) => ({
        ...current,
        phase: "error",
        error: GENERATION_ERROR,
      }))
    }, GENERATION_TIMEOUT_MS)

    return () => window.clearTimeout(handle)
  }, [state.phase, finish])

  const select = useCallback((optionIndex: number) => {
    setState((current) => {
      if (current.phase !== "active") return current

      const answer = current.answers[current.index]

      if (!answer || answer.submitted) return current

      const answers = [...current.answers]

      answers[current.index] = { ...answer, selectedIndex: optionIndex }

      return { ...current, answers }
    })
  }, [])

  const submit = useCallback(() => {
    setState((current) => {
      if (current.phase !== "active") return current

      const answer = current.answers[current.index]

      if (!answer || answer.submitted) return current
      if (answer.selectedIndex === null) return current

      const question = current.questions[current.index]
      const answers = [...current.answers]

      answers[current.index] = {
        ...answer,
        submitted: true,
        correct: Boolean(question?.options[answer.selectedIndex]?.isCorrect),
      }

      return { ...current, answers }
    })
  }, [])

  const next = useCallback(() => {
    setState((current) => {
      if (current.phase !== "active") return current

      const isLast = current.index >= current.questions.length - 1

      if (isLast) return { ...current, phase: "results" }

      return { ...current, index: current.index + 1 }
    })
  }, [])

  const retry = useCallback((baseline: number) => {
    const { topic } = stateRef.current

    if (!topic) return

    startQuiz(topic, baseline)
  }, [startQuiz])

  const goBack = useCallback(() => {
    setState((current) => ({
      ...current,
      phase: "idle",
      questions: [],
      answers: [],
      index: 0,
      error: null,
    }))
  }, [])

  const reset = useCallback(() => {
    latestResponseRef.current = null
    setState(initialState)
  }, [])

  /**
   * Called when the chat transcript is cleared. Recorded baselines point into
   * the old transcript, so they must be dropped or a later normal message could
   * land on a stale index and be hidden by mistake.
   */
  const clearRequests = useCallback(() => {
    setRequests([])
  }, [])

  const question = state.questions[state.index] ?? null
  const answer = state.answers[state.index] ?? null

  const correctCount = useMemo(
    () => state.answers.filter((item) => item.correct).length,
    [state.answers]
  )

  const incorrectCount = useMemo(
    () => state.answers.filter((item) => item.submitted && !item.correct).length,
    [state.answers]
  )

  const submittedCount = correctCount + incorrectCount

  return {
    phase: state.phase,
    topic: state.topic,
    questions: state.questions,
    answers: state.answers,
    question,
    index: state.index,
    total: state.questions.length,
    selectedIndex: answer?.selectedIndex ?? null,
    submitted: answer?.submitted ?? false,
    submittedCount,
    correctCount,
    incorrectCount,
    error: state.error,
    isLastQuestion: state.index >= state.questions.length - 1,
    requests,
    startQuiz,
    sync,
    select,
    submit,
    next,
    retry,
    goBack,
    reset,
    clearRequests,
  }
}

export type QuizSession = ReturnType<typeof useQuizSession>
