"use client";

import { QuestionType } from "@/types";
import { BottomSheet } from "@/components/ui";
import {
  CircleDot,
  CheckSquare,
  ToggleLeft,
  TextCursor,
  ArrowRightLeft,
  ArrowUpDown,
} from "lucide-react";
import { cn } from "@/utils/cn";

type QuestionTypeOption = {
  type: QuestionType;
  icon: React.ReactNode;
  label: string;
  description: string;
};

const questionTypes: QuestionTypeOption[] = [
  {
    type: "multiple_choice",
    icon: <CircleDot className="h-5 w-5" />,
    label: "Multiple Choice",
    description: "Single correct answer from multiple options",
  },
  {
    type: "multi_select",
    icon: <CheckSquare className="h-5 w-5" />,
    label: "Multi-Select",
    description: "Multiple correct answers can be selected",
  },
  {
    type: "true_false",
    icon: <ToggleLeft className="h-5 w-5" />,
    label: "True/False",
    description: "Simple true or false question",
  },
  {
    type: "fill_in_blank",
    icon: <TextCursor className="h-5 w-5" />,
    label: "Fill in the Blank",
    description: "Text input with expected answer",
  },
  {
    type: "matching",
    icon: <ArrowRightLeft className="h-5 w-5" />,
    label: "Matching",
    description: "Match items from two columns",
  },
  {
    type: "ordering",
    icon: <ArrowUpDown className="h-5 w-5" />,
    label: "Ordering",
    description: "Arrange items in correct sequence",
  },
];

type AddQuestionSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (type: QuestionType) => void;
};

export function AddQuestionSheet({
  isOpen,
  onClose,
  onSelect,
}: AddQuestionSheetProps) {
  const handleSelect = (type: QuestionType) => {
    onSelect(type);
    onClose();
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Add Question">
      <div className="grid gap-2 p-4 sm:grid-cols-2">
        {questionTypes.map((questionType) => (
          <button
            key={questionType.type}
            onClick={() => handleSelect(questionType.type)}
            className={cn(
              "flex items-start gap-4 rounded-md border border-neutral-200 p-4 text-left transition-all",
              "hover:border-primary hover:bg-primary/5"
            )}
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              {questionType.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-navy-900">{questionType.label}</p>
              <p className="mt-0.5 text-small text-neutral-500">
                {questionType.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </BottomSheet>
  );
}
