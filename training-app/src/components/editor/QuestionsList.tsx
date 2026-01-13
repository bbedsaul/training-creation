"use client";

import { Plus } from "lucide-react";
import { AssessmentQuestion } from "@/types";
import { Button, EmptyState } from "@/components/ui";
import { QuestionCard } from "./QuestionCard";
import { ClipboardCheck } from "lucide-react";

type QuestionsListProps = {
  questions: AssessmentQuestion[];
  selectedQuestionId?: string;
  onSelectQuestion: (question: AssessmentQuestion) => void;
  onAddQuestion: () => void;
  onDeleteQuestion: (questionId: string) => void;
  onDuplicateQuestion: (question: AssessmentQuestion) => void;
};

export function QuestionsList({
  questions,
  selectedQuestionId,
  onSelectQuestion,
  onAddQuestion,
  onDeleteQuestion,
  onDuplicateQuestion,
}: QuestionsListProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-body font-medium text-navy-900">
          Questions ({questions.length})
        </h3>
        <Button size="sm" onClick={onAddQuestion}>
          <Plus className="mr-1.5 h-4 w-4" />
          Add Question
        </Button>
      </div>

      {questions.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title="No questions yet"
          description="Add questions to create your assessment."
        />
      ) : (
        <div className="space-y-3">
          {questions.map((question, index) => (
            <QuestionCard
              key={question.id}
              question={question}
              index={index}
              isSelected={question.id === selectedQuestionId}
              onClick={() => onSelectQuestion(question)}
              onDelete={() => onDeleteQuestion(question.id)}
              onDuplicate={() => onDuplicateQuestion(question)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
