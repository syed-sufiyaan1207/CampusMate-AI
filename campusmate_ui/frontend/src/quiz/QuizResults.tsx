import React from "react"
import { ArrowLeft, GraduationCap, RefreshCw, Target, Trophy, XCircle } from "lucide-react"

import type { QuizAnswer, QuizQuestion } from "./types"
import { cn } from "../lib/utils"

function getPerformanceMessage(accuracy: number) {
  if (accuracy === 100) {
    return "Perfect score. You have this topic completely mastered."
  }

  if (accuracy >= 80) {
    return "Great work. Review the concepts you missed and you are set."
  }

  if (accuracy >= 60) {
    return "Good effort. A quick revision will push you higher."
  }

  if (accuracy >= 40) {
    return "Getting there. Revise the topic once more, then retry."
  }

  return "Keep going. Study this topic again, then try the quiz."
}

type QuizResultsProps = {
  topic: string
  questions: QuizQuestion[]
  answers: QuizAnswer[]
  onRetry: () => void
  onBack: () => void
}

export function QuizResults({
  topic,
  questions,
  answers,
  onRetry,
  onBack,
}: QuizResultsProps) {
  const correct = answers.filter((answer) => answer.correct).length
  const incorrect = answers.filter(
    (answer) => answer.submitted && !answer.correct
  ).length
  const total = questions.length
  const answered = correct + incorrect
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0

  return (
    <div className="quiz-results">
      <div className="quiz-results-hero">
        <div className="quiz-results-icon">
          <Trophy size={26} />
        </div>

        <h3 className="quiz-results-title">Quiz Complete</h3>

        <p className="quiz-results-topic">{topic}</p>
      </div>

      <div className="quiz-score-card">
        <span className="quiz-score-label">Score</span>

        <span className="quiz-score-value">
          {correct}
          <span className="quiz-score-total"> / {total}</span>
        </span>

        <div
          className="quiz-progress"
          role="progressbar"
          aria-valuenow={accuracy}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={cn(
              "quiz-progress-fill",
              accuracy >= 60
                ? "good"
                : accuracy >= 40
                  ? "average"
                  : "low"
            )}
            style={{ width: `${accuracy}%` }}
          />
        </div>

        <span className="quiz-score-accuracy">
          Accuracy: {accuracy}%
        </span>
      </div>

      <div className="quiz-stat-grid">
        <div className="quiz-stat">
          <div className="quiz-stat-icon quiz-stat-icon-correct">
            <Target size={16} />
          </div>

          <span className="quiz-stat-value">{correct}</span>

          <span className="quiz-stat-label">Correct</span>
        </div>

        <div className="quiz-stat">
          <div className="quiz-stat-icon quiz-stat-icon-incorrect">
            <XCircle size={16} />
          </div>

          <span className="quiz-stat-value">{incorrect}</span>

          <span className="quiz-stat-label">Incorrect</span>
        </div>
      </div>

      <div className="quiz-performance">
        <GraduationCap size={16} />

        <span>{getPerformanceMessage(accuracy)}</span>
      </div>

      <div className="quiz-actions">
        <button
          type="button"
          className="quiz-primary-button"
          onClick={onRetry}
        >
          <RefreshCw size={16} />
          Retry Quiz
        </button>

        <button
          type="button"
          className="quiz-ghost-button"
          onClick={onBack}
        >
          <ArrowLeft size={15} />
          Back to Study Mode
        </button>
      </div>
    </div>
  )
}


