"use client";

import { cn } from "@/utils/cn";
import { TrainingStatus } from "@/types";

type FilterOption = {
  value: TrainingStatus | "all";
  label: string;
  count?: number;
};

type FilterChipsProps = {
  options: FilterOption[];
  value: TrainingStatus | "all";
  onChange: (value: TrainingStatus | "all") => void;
  className?: string;
};

export function FilterChips({
  options,
  value,
  onChange,
  className,
}: FilterChipsProps) {
  return (
    <div
      className={cn("flex gap-2 overflow-x-auto pb-2 scrollbar-hide", className)}
      role="radiogroup"
      aria-label="Filter trainings by status"
    >
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          role="radio"
          aria-checked={value === option.value}
          className={cn(
            "inline-flex flex-shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-small font-medium transition-colors",
            value === option.value
              ? "bg-primary text-white"
              : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
          )}
        >
          {option.label}
          {option.count !== undefined && (
            <span
              className={cn(
                "rounded-full px-1.5 text-caption",
                value === option.value
                  ? "bg-white/20"
                  : "bg-neutral-200"
              )}
            >
              {option.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
