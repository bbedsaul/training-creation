"use client";

import { GripVertical, Trash2, Copy } from "lucide-react";
import { AssessmentQuestion, QuestionType } from "@/types";
import { cn } from "@/utils/cn";

type QuestionCardProps = {
  question: AssessmentQuestion;
  index: number;
  isSelected?: boolean;
  onClick?: () => void;
  onDelete?: () => void;
  onDuplicate?: () => void;
  dragHandleProps?: Record<string, unknown>;
  className?: string;
};

const questionTypeLabels: Record<QuestionType, string> = {
  multiple_choice: "Multiple Choice",
  multi_select: "Multi-Select",
  true_false: "True/False",
  fill_in_blank: "Fill in the Blank",
  matching: "Matching",
  ordering: "Ordering",
};

export function QuestionCard({
  question,
  index,
  isSelected,
  onClick,
  onDelete,
  onDuplicate,
  dragHandleProps,
  className,
}: QuestionCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "group cursor-pointer rounded-md border bg-white p-4 transition-all hover:shadow-subtle",
        isSelected
          ? "border-primary ring-2 ring-primary/20"
          : "border-neutral-200",
        className
      )}
    >
      <div className="flex items-start gap-3">
        {/* Drag handle */}
        <button
          {...dragHandleProps}
          className="mt-1 flex-shrink-0 cursor-grab p-1 text-neutral-300 hover:text-neutral-500 active:cursor-grabbing"
          aria-label="Drag to reorder"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        {/* Question number */}
        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded bg-primary/10 text-caption font-semibold text-primary">
          {index + 1}
        </div>

        {/* Question content */}
        <div className="flex-1 min-w-0">
          <p className="line-clamp-2 text-body text-navy-900">
            {question.prompt}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <span className="rounded bg-neutral-100 px-2 py-0.5 text-caption text-neutral-600">
              {questionTypeLabels[question.type]}
            </span>
            <span className="text-caption text-neutral-500">
              {question.points} {question.points === 1 ? "point" : "points"}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate?.();
            }}
            className="rounded p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
            aria-label="Duplicate question"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
            className="rounded p-1.5 text-neutral-400 hover:bg-red-50 hover:text-red-600"
            aria-label="Delete question"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
