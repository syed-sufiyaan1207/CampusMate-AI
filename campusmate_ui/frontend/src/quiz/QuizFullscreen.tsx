import React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ListChecks, X } from "lucide-react"

import { QuizResults } from "./QuizResults"
import { QuizError, QuizLoading, QuizView } from "./QuizView"
import type { QuizSession } from "./useQuizSession"
import { cn } from "../lib/utils"

const STEP_LABELS: Record<string, string> = {
  generating: "Preparing questions",
  active: "Answering",
  results: "Results",
  error: "Unavailable",
}

type QuizFullscreenProps = {
  quiz: QuizSession
  onRetry: () => void
  onFallback: () => void
  onBack: () => void
  onExit: () => void
}

export function QuizFullscreen({
  quiz,
  onRetry,
  onFallback,
  onBack,
  onExit,
}: QuizFullscreenProps) {
  const isActive = quiz.phase === "active"
  const isResults = quiz.phase === "results"
  const showSteps = isActive || isResults

  const stepKey = isActive
    ? `question-${quiz.index}`
    : quiz.phase

  return (
    <motion.div
      className="quiz-fullscreen"
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.99 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-label="CampusMate quiz"
    >
      <header className="quiz-fullscreen-header">
        <div className="quiz-fullscreen-brand">
          <span className="quiz-fullscreen-mark">
            <ListChecks size={18} />
          </span>

          <div className="quiz-fullscreen-title">
            <span className="quiz-fullscreen-eyebrow">
              {STEP_LABELS[quiz.phase] ?? "Quiz"}
            </span>

            <h2 className="quiz-fullscreen-topic">
              {quiz.topic}
            </h2>
          </div>
        </div>

        <div className="quiz-fullscreen-header-right">
          {showSteps && quiz.total > 0 && (
            <div
              className="quiz-steps"
              aria-label={`${quiz.submittedCount} of ${quiz.total} answered`}
            >
              {Array.from({ length: quiz.total }, (_, step) => {
                const isDone =
                  quiz.answers[step]?.submitted === true
                const isCurrent = isActive && step === quiz.index

                return (
                  <span
                    key={step}
                    className={cn(
                      "quiz-step",
                      isDone && "done",
                      isCurrent && "current"
                    )}
                  />
                )
              })}
            </div>
          )}

          <span className="quiz-fullscreen-counter">
            {isResults
              ? `${quiz.correctCount} / ${quiz.total}`
              : isActive
                ? `${quiz.index + 1} / ${quiz.total}`
                : quiz.phase === "generating"
                  ? "â€¦"
                  : ""}
          </span>

          <button
            className="icon-button quiz-fullscreen-close"
            onClick={onExit}
            aria-label="Exit quiz"
            title="Exit quiz"
          >
            <X size={18} />
          </button>
        </div>
      </header>

      <div className="quiz-fullscreen-body">
        <div className="quiz-fullscreen-inner">
          {/*
            No mode="wait" here on purpose: it mounts the next phase only
            after the outgoing one finishes its exit animation, so an
            interrupted/hidden-tab exit leaves the user stuck on the previous
            screen (e.g. the loading spinner) with no way to reach the quiz.
            The default overlap keeps the incoming phase mountable at once.
          */}
          <AnimatePresence initial={false}>
            <motion.div
              key={stepKey}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20, pointerEvents: "none" }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {quiz.phase === "generating" ? (
                <QuizLoading
                  topic={quiz.topic}
                  onBack={onBack}
                />
              ) : quiz.phase === "error" ? (
                <QuizError
                  topic={quiz.topic}
                  message={
                    quiz.error ??
                    "CampusMate could not build a quiz for this topic."
                  }
                  onRetry={onRetry}
                  onFallback={onFallback}
                  onBack={onBack}
                />
              ) : quiz.phase === "results" ? (
                <QuizResults
                  topic={quiz.topic}
                  questions={quiz.questions}
                  answers={quiz.answers}
                  onRetry={onRetry}
                  onBack={onBack}
                />
              ) : quiz.question ? (
                <QuizView
                  question={quiz.question}
                  questionNumber={quiz.index + 1}
                  questionTotal={quiz.total}
                  selectedIndex={quiz.selectedIndex}
                  submitted={quiz.submitted}
                  isLast={quiz.isLastQuestion}
                  onSelect={quiz.select}
                  onSubmit={quiz.submit}
                  onNext={quiz.next}
                  onBack={onBack}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}


