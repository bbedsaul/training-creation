"use client";

import { forwardRef } from "react";
import { cn } from "@/utils/cn";

type PromptInputProps = {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  placeholder?: string;
  label?: string;
  hint?: string;
  error?: string;
  className?: string;
  disabled?: boolean;
};

export const PromptInput = forwardRef<HTMLTextAreaElement, PromptInputProps>(
  function PromptInput(
    {
      value,
      onChange,
      maxLength = 2000,
      placeholder = "Describe the training you want to create...",
      label,
      hint,
      error,
      className,
      disabled,
    },
    ref
  ) {
    const characterCount = value.length;
    const isOverLimit = maxLength && characterCount > maxLength;
    const isNearLimit = maxLength && characterCount > maxLength * 0.9;

    return (
      <div className={cn("space-y-2", className)}>
        {label && (
          <label className="text-body font-medium text-navy-900">{label}</label>
        )}
        <div className="relative">
          <textarea
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            maxLength={maxLength ? maxLength + 100 : undefined} // Allow slight overflow for UX
            disabled={disabled}
            rows={6}
            className={cn(
              "w-full resize-none rounded-xl border bg-white px-4 py-3 text-body text-navy-900 shadow-sm transition-all duration-200",
              "placeholder:text-neutral-400",
              "focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
              "disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-400",
              error || isOverLimit
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-neutral-200"
            )}
          />
          {maxLength && (
            <div
              className={cn(
                "absolute bottom-3 right-3 text-caption",
                isOverLimit
                  ? "text-red-500"
                  : isNearLimit
                  ? "text-amber-500"
                  : "text-neutral-400"
              )}
            >
              {characterCount.toLocaleString()}/{maxLength.toLocaleString()}
            </div>
          )}
        </div>
        {hint && !error && (
          <p className="text-small text-neutral-500">{hint}</p>
        )}
        {error && <p className="text-small text-red-500">{error}</p>}
      </div>
    );
  }
);
