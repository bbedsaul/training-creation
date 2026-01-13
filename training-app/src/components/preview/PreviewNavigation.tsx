"use client";

import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui";

type PreviewNavigationProps = {
  currentIndex: number;
  totalCount: number;
  isCompleted: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onMarkComplete: () => void;
};

export function PreviewNavigation({
  currentIndex,
  totalCount,
  isCompleted,
  onPrevious,
  onNext,
  onMarkComplete,
}: PreviewNavigationProps) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalCount - 1;

  return (
    <div className="sticky bottom-0 border-t border-neutral-100 bg-white py-4">
      <div className="container mx-auto flex items-center justify-between px-4">
        <Button
          variant="ghost"
          leftIcon={<ChevronLeft className="h-4 w-4" />}
          onClick={onPrevious}
          disabled={isFirst}
        >
          Previous
        </Button>

        <div className="flex items-center gap-2">
          {!isCompleted && (
            <Button
              variant="secondary"
              leftIcon={<Check className="h-4 w-4" />}
              onClick={onMarkComplete}
            >
              Mark Complete
            </Button>
          )}
          {isCompleted && (
            <span className="flex items-center gap-1.5 text-small font-medium text-green-600">
              <Check className="h-4 w-4" />
              Completed
            </span>
          )}
        </div>

        <Button
          rightIcon={<ChevronRight className="h-4 w-4" />}
          onClick={onNext}
          disabled={isLast}
        >
          {isLast ? "Finish" : "Next"}
        </Button>
      </div>
    </div>
  );
}
