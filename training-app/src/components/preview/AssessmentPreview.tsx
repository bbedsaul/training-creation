"use client";

import { useState } from "react";
import { ClipboardCheck, X, ChevronRight, Trophy } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { cn } from "@/utils/cn";

type Question = {
  id: string;
  type: "multiple-choice" | "true-false" | "short-answer";
  question: string;
  options?: string[];
  correctAnswer: string | number;
};

type AssessmentPreviewProps = {
  title: string;
  questions: Question[];
  passingScore?: number;
  onComplete?: (score: number) => void;
};

export function AssessmentPreview({
  title,
  questions,
  passingScore = 70,
  onComplete,
}: AssessmentPreviewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswer = (answer: string | number) => {
    setAnswers({ ...answers, [currentQuestion.id]: answer });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);

    const correctAnswers = questions.filter(
      (q) => answers[q.id] === q.correctAnswer
    ).length;
    const score = Math.round((correctAnswers / questions.length) * 100);

    if (onComplete) {
      onComplete(score);
    }
  };

  const calculateScore = () => {
    const correctAnswers = questions.filter(
      (q) => answers[q.id] === q.correctAnswer
    ).length;
    return Math.round((correctAnswers / questions.length) * 100);
  };

  if (showResults) {
    const score = calculateScore();
    const passed = score >= passingScore;

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <h2 className="text-h3 text-navy-900">{title}</h2>
        </div>

        <Card className="p-8 text-center">
          <div className={cn(
            "mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full",
            passed ? "bg-green-100" : "bg-red-100"
          )}>
            {passed ? (
              <Trophy className="h-10 w-10 text-green-600" />
            ) : (
              <X className="h-10 w-10 text-red-600" />
            )}
          </div>

          <h3 className="text-h2 text-navy-900">{score}%</h3>
          <p className={cn(
            "mt-1 text-body font-medium",
            passed ? "text-green-600" : "text-red-600"
          )}>
            {passed ? "Assessment Passed!" : "Assessment Not Passed"}
          </p>
          <p className="mt-2 text-small text-neutral-500">
            You answered {questions.filter((q) => answers[q.id] === q.correctAnswer).length} of {questions.length} questions correctly.
            {!passed && ` You need ${passingScore}% to pass.`}
          </p>

          <div className="mt-6 flex justify-center gap-3">
            {!passed && (
              <Button
                variant="secondary"
                onClick={() => {
                  setShowResults(false);
                  setCurrentQuestionIndex(0);
                  setAnswers({});
                }}
              >
                Try Again
              </Button>
            )}
            <Button onClick={() => onComplete?.(score)}>
              {passed ? "Continue" : "Review Answers"}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-h3 text-navy-900">{title}</h2>
            <p className="text-small text-neutral-500">
              Question {currentQuestionIndex + 1} of {questions.length}
            </p>
          </div>
        </div>
        <span className="text-small text-neutral-500">
          Passing score: {passingScore}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-2 rounded-full bg-neutral-100">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question */}
      <Card className="p-6">
        <p className="text-body font-medium text-navy-900 mb-4">
          {currentQuestion.question}
        </p>

        {currentQuestion.type === "multiple-choice" && currentQuestion.options && (
          <div className="space-y-2">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className={cn(
                  "w-full rounded-lg border p-3 text-left transition-all",
                  answers[currentQuestion.id] === index
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-neutral-200 hover:border-neutral-300"
                )}
              >
                <span className="flex items-center gap-3">
                  <span className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full border-2 text-small font-medium",
                    answers[currentQuestion.id] === index
                      ? "border-primary bg-primary text-white"
                      : "border-neutral-300 text-neutral-500"
                  )}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="text-body">{option}</span>
                </span>
              </button>
            ))}
          </div>
        )}

        {currentQuestion.type === "true-false" && (
          <div className="flex gap-3">
            {["True", "False"].map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option.toLowerCase())}
                className={cn(
                  "flex-1 rounded-lg border p-4 text-center font-medium transition-all",
                  answers[currentQuestion.id] === option.toLowerCase()
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-neutral-200 hover:border-neutral-300"
                )}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {currentQuestion.type === "short-answer" && (
          <textarea
            value={(answers[currentQuestion.id] as string) || ""}
            onChange={(e) => handleAnswer(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full rounded-lg border border-neutral-200 p-3 text-body focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            rows={3}
          />
        )}
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          Previous
        </Button>

        {currentQuestionIndex === questions.length - 1 ? (
          <Button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < questions.length}
          >
            Submit Assessment
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            rightIcon={<ChevronRight className="h-4 w-4" />}
            disabled={!answers[currentQuestion.id]}
          >
            Next
          </Button>
        )}
      </div>
    </div>
  );
}
