import type { QuizQuestion } from "./types"

export const QUIZ_SENTINEL = "<<<CAMPUSMATE_QUIZ_END>>>"

export const QUIZ_QUESTION_COUNT = 5

export const QUIZ_OPTION_COUNT = 4

const MAX_EXPLANATION_LENGTH = 420

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"]

export function optionLetter(index: number) {
  return OPTION_LETTERS[index] ?? String(index + 1)
}

export function buildQuizPrompt(topic: string) {
  return [
    `Create a ${QUIZ_QUESTION_COUNT}-question multiple-choice quiz about "${topic}".`,
    "",
    "Reply with ONLY one JSON object inside a single ```json code block.",
    "Do not write anything before or after the code block.",
    "",
    "Use exactly this shape:",
    "{",
    '  "questions": [',
    '    {',
    '      "question": "the question text",',
    '      "options": ["option A", "option B", "option C", "option D"],',
    '      "answer": 0,',
    '      "explanation": "one or two sentences explaining why the answer is correct"',
    "    }",
    "  ]",
    "}",
    "",
    "Rules:",
    `- Exactly ${QUIZ_QUESTION_COUNT} questions.`,
    `- Exactly ${QUIZ_OPTION_COUNT} options per question.`,
    '- "answer" is the 0-based index of the single correct option.',
    "- Exactly one option is correct.",
    "- Keep questions and options short.",
    "- Cover different parts of the topic.",
    "",
    `After the code block, output this marker on its own line: ${QUIZ_SENTINEL}`,
  ].join("\n")
}

export function stripSentinel(text: string) {
  return text.split(QUIZ_SENTINEL).join("")
}

function sliceTopLevelObjects(source: string) {
  const objects: string[] = []

  let depth = 0
  let start = -1
  let inString = false
  let escaped = false

  for (let i = 0; i < source.length; i += 1) {
    const char = source[i]

    if (inString) {
      if (escaped) escaped = false
      else if (char === "\\") escaped = true
      else if (char === '"') inString = false
      continue
    }

    if (char === '"') inString = true
    else if (char === "{") {
      if (depth === 0) start = i
      depth += 1
    } else if (char === "}") {
      depth -= 1
      if (depth === 0 && start !== -1) {
        objects.push(source.slice(start, i + 1))
        start = -1
      }
    }
  }

  return objects
}

function findQuestionsArraySource(text: string) {
  const match = /"questions"\s*:\s*\[/.exec(text)

  if (!match) return null

  const start = match.index + match[0].length

  let depth = 1
  let inString = false
  let escaped = false

  for (let i = start; i < text.length; i += 1) {
    const char = text[i]

    if (inString) {
      if (escaped) escaped = false
      else if (char === "\\") escaped = true
      else if (char === '"') inString = false
      continue
    }

    if (char === '"') inString = true
    else if (char === "[") depth += 1
    else if (char === "]") {
      depth -= 1
      if (depth === 0) return text.slice(start, i)
    }
  }

  return text.slice(start)
}

function toOptionText(option: unknown) {
  if (typeof option === "string") return option.trim()
  if (option && typeof option === "object") {
    const value = (option as { text?: unknown }).text
    if (typeof value === "string") return value.trim()
  }
  return ""
}

function resolveAnswerIndex(raw: unknown, options: string[]) {
  if (typeof raw === "number" && Number.isInteger(raw)) {
    if (raw >= 0 && raw < options.length) return raw
    return null
  }

  if (typeof raw === "string") {
    const trimmed = raw.trim()

    if (/^\d+$/.test(trimmed)) {
      const numeric = Number.parseInt(trimmed, 10)
      if (numeric >= 0 && numeric < options.length) return numeric
    }

    const byText = options.findIndex(
      (option) => option.toLowerCase() === trimmed.toLowerCase()
    )

    if (byText !== -1) return byText

    const byLetter = OPTION_LETTERS.indexOf(
      trimmed.replace(/[).:\s]/g, "").toUpperCase()
    )

    if (byLetter !== -1 && byLetter < options.length) return byLetter
  }

  return null
}

function normalizeQuestion(raw: unknown, position: number) {
  if (!raw || typeof raw !== "object") return null

  const record = raw as Record<string, unknown>

  const text = typeof record.question === "string" ? record.question.trim() : ""
  const rawOptions = Array.isArray(record.options) ? record.options : []

  const options = rawOptions
    .map(toOptionText)
    .filter((option) => option.length > 0)
    .slice(0, QUIZ_OPTION_COUNT)

  if (text.length === 0 || options.length < 2) return null

  const answerIndex = resolveAnswerIndex(
    record.answer ?? record.correct ?? record.correctIndex,
    options
  )

  if (answerIndex === null) return null

  const explanation =
    typeof record.explanation === "string"
      ? record.explanation.trim().slice(0, MAX_EXPLANATION_LENGTH)
      : ""

  return {
    id: `q${position + 1}`,
    text,
    options: options.map((option, index) => ({
      text: option,
      isCorrect: index === answerIndex,
    })),
    explanation,
  } satisfies QuizQuestion
}

function normalizeQuestions(list: unknown) {
  if (!Array.isArray(list)) return []

  const questions: QuizQuestion[] = []

  list.slice(0, QUIZ_QUESTION_COUNT).forEach((item, position) => {
    const question = normalizeQuestion(item, position)

    if (question) questions.push(question)
  })

  return questions
}

function tryParseWholeObject(source: string) {
  const start = source.indexOf("{")
  const end = source.lastIndexOf("}")

  if (start === -1 || end <= start) return []

  try {
    const parsed = JSON.parse(source.slice(start, end + 1)) as {
      questions?: unknown
    }

    return normalizeQuestions(parsed?.questions)
  } catch {
    return []
  }
}

function tryParsePerObject(source: string) {
  const arraySource = findQuestionsArraySource(source)

  if (arraySource === null) return []

  const questions: QuizQuestion[] = []

  sliceTopLevelObjects(arraySource).forEach((chunk, position) => {
    if (questions.length >= QUIZ_QUESTION_COUNT) return

    try {
      const question = normalizeQuestion(JSON.parse(chunk), position)

      if (question) questions.push(question)
    } catch {
      // Incomplete or malformed chunk from a truncated response.
    }
  })

  return questions
}

export function parseQuiz(raw: string) {
  if (!raw) return null

  const cleaned = stripSentinel(raw)

  const candidates: string[] = []

  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(cleaned)

  if (fenced?.[1]) candidates.push(fenced[1])

  candidates.push(cleaned)

  for (const candidate of candidates) {
    const whole = tryParseWholeObject(candidate)

    if (whole.length > 0) return whole

    const partial = tryParsePerObject(candidate)

    if (partial.length > 0) return partial
  }

  return null
}
