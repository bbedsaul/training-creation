"use client";

import { Check, AlertCircle } from "lucide-react";
import { cn } from "@/utils/cn";

type TaskStatusIndicatorProps = {
  isComplete: boolean;
  hasError?: boolean;
  className?: string;
};

export function TaskStatusIndicator({
  isComplete,
  hasError,
  className,
}: TaskStatusIndicatorProps) {
  if (hasError) {
    return (
      <div
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded-full bg-red-100",
          className
        )}
      >
        <AlertCircle className="h-3 w-3 text-red-500" />
      </div>
    );
  }

  if (isComplete) {
    return (
      <div
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded-full bg-green-100",
          className
        )}
      >
        <Check className="h-3 w-3 text-green-600" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "h-5 w-5 rounded-full border-2 border-neutral-300",
        className
      )}
    />
  );
}
