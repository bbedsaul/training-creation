"use client";

import { forwardRef, useState } from "react";
import { cn } from "@/utils/cn";
import { AISparkleButton } from "./AISparkleButton";

type AIInputProps = {
  label?: string;
  error?: string;
  hint?: string;
  onAIClick?: () => void;
  isAILoading?: boolean;
  showAIButton?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>;

export const AIInput = forwardRef<HTMLInputElement, AIInputProps>(
  (
    {
      label,
      error,
      hint,
      onAIClick,
      isAILoading = false,
      showAIButton = true,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    const [isFocused, setIsFocused] = useState(false);

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1 block text-small font-medium text-neutral-700"
          >
            {label}
          </label>
        )}
        <div
          className={cn(
            "flex items-center gap-2 rounded-sm border bg-white px-3 py-2 transition-colors",
            isFocused
              ? "border-primary ring-1 ring-primary"
              : "border-neutral-200",
            error && "border-red-500 focus-within:border-red-500 focus-within:ring-red-500"
          )}
        >
          <input
            ref={ref}
            id={inputId}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            className={cn(
              "flex-1 border-0 bg-transparent text-body outline-none",
              "placeholder:text-neutral-400",
              "disabled:cursor-not-allowed disabled:text-neutral-400",
              className
            )}
            {...props}
          />
          {showAIButton && (
            <AISparkleButton
              onClick={onAIClick}
              isLoading={isAILoading}
              size="sm"
              disabled={props.disabled}
            />
          )}
        </div>
        {error && <p className="mt-1 text-small text-red-500">{error}</p>}
        {hint && !error && (
          <p className="mt-1 text-small text-neutral-400">{hint}</p>
        )}
      </div>
    );
  }
);

AIInput.displayName = "AIInput";
