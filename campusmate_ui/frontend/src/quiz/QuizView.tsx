import React from "react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ListChecks,
  RefreshCw,
  X,
} from "lucide-react"

import { optionLetter } from "./parseQuiz"
import type { QuizQuestion } from "./types"
import { cn } from "../lib/utils"

type QuizViewProps = {
  question: QuizQuestion
  questionNumber: number
  questionTotal: number
  selectedIndex: number | null
  submitted: boolean
  isLast: boolean
  onSelect: (index: number) => void
  onSubmit: () => void
  onNext: () => void
  onBack: () => void
}

export function QuizView({
  question,
  questionNumber,
  questionTotal,
  selectedIndex,
  submitted,
  isLast,
  onSelect,
  onSubmit,
  onNext,
  onBack,
}: QuizViewProps) {
  const progress =
    questionTotal > 0 ? (questionNumber / questionTotal) * 100 : 0

  const isCorrect = submitted && question.options[selectedIndex ?? -1]?.isCorrect

  return (
    <div className="quiz-view">
      <div className="quiz-progress-row">
        <span className="quiz-counter">
          Question {questionNumber} of {questionTotal}
        </span>

        <span className="quiz-counter-muted">
          {Math.round(progress)}%
        </span>
      </div>

      <div
        className="quiz-progress"
        role="progressbar"
        aria-valuenow={questionNumber}
        aria-valuemin={1}
        aria-valuemax={questionTotal}
      >
        <div
          className="quiz-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h3 className="quiz-question">{question.text}</h3>

      <div className="quiz-options">
        {question.options.map((option, index) => {
          const isSelected = selectedIndex === index
          const showCorrect = submitted && option.isCorrect
          const showIncorrect =
            submitted && isSelected && !option.isCorrect

          return (
            <button
              key={option.text}
              type="button"
              className={cn(
                "quiz-option",
                isSelected && "selected",
                showCorrect && "correct",
                showIncorrect && "incorrect",
                submitted && "locked"
              )}
              onClick={() => onSelect(index)}
              disabled={submitted}
            >
              <span className="quiz-option-letter">
                {showCorrect ? (
                  <Check size={14} />
                ) : showIncorrect ? (
                  <X size={14} />
                ) : (
                  optionLetter(index)
                )}
              </span>

              <span className="quiz-option-text">
                {option.text}
              </span>
            </button>
          )
        })}
      </div>

      {submitted && (
        <div
          className={cn(
            "quiz-feedback",
            isCorrect ? "correct" : "incorrect"
          )}
        >
          <div className="quiz-feedback-title">
            {isCorrect ? (
              <CheckCircle2 size={16} />
            ) : (
              <AlertTriangle size={16} />
            )}

            {isCorrect
              ? "Correct"
              : "Not quite"}
          </div>

          {!isCorrect && (
            <div className="quiz-correct-answer">
              Correct answer:{" "}
              <strong>
                {question.options
                  .find((option) => option.isCorrect)
                  ?.text}
              </strong>
            </div>
          )}

          {question.explanation && (
            <p className="quiz-explanation">
              {question.explanation}
            </p>
          )}
        </div>
      )}

      <div className="quiz-actions">
        {!submitted ? (
          <button
            type="button"
            className="quiz-primary-button"
            onClick={onSubmit}
            disabled={selectedIndex === null}
          >
            <Check size={16} />
            Submit Answer
          </button>
        ) : (
          <button
            type="button"
            className="quiz-primary-button"
            onClick={onNext}
          >
            {isLast ? "See Results" : "Next Question"}
            <ArrowRight size={16} />
          </button>
        )}

        <button
          type="button"
          className="quiz-ghost-button"
          onClick={onBack}
        >
          <ArrowLeft size={15} />
          Change activity
        </button>
      </div>
    </div>
  )
}

type QuizLoadingProps = {
  topic: string
  onBack: () => void
}

export function QuizLoading({ topic, onBack }: QuizLoadingProps) {
  return (
    <div className="quiz-status">
      <div className="quiz-status-icon">
        <ListChecks size={22} />
      </div>

      <h3 className="quiz-status-title">Building your quiz</h3>

      <p className="quiz-status-text">
        CampusMate is preparing 5 questions on {topic}. This
        takes a few seconds.
      </p>

      <div className="quiz-status-pulse">
        <span />
        <span />
        <span />
      </div>

      <div className="quiz-actions quiz-actions-center">
        <button
          type="button"
          className="quiz-ghost-button"
          onClick={onBack}
        >
          <ArrowLeft size={15} />
          Cancel
        </button>
      </div>
    </div>
  )
}

type QuizErrorProps = {
  topic: string
  message: string
  onRetry: () => void
  onFallback: () => void
  onBack: () => void
}

export function QuizError({
  topic,
  message,
  onRetry,
  onFallback,
  onBack,
}: QuizErrorProps) {
  return (
    <div className="quiz-status">
      <div className="quiz-status-icon quiz-status-icon-error">
        <AlertTriangle size={22} />
      </div>

      <h3 className="quiz-status-title">Quiz unavailable</h3>

      <p className="quiz-status-text">{message}</p>

      <div className="quiz-actions quiz-actions-center">
        <button
          type="button"
          className="quiz-primary-button"
          onClick={onRetry}
        >
          <RefreshCw size={16} />
          Try Again
        </button>

        <button
          type="button"
          className="quiz-ghost-button"
          onClick={onFallback}
        >
          <ListChecks size={15} />
          Chat-based quiz on {topic}
        </button>

        <button
          type="button"
          className="quiz-ghost-button"
          onClick={onBack}
        >
          <ArrowLeft size={15} />
          Change activity
        </button>
      </div>
    </div>
  )
}


