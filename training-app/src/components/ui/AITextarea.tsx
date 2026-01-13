"use client";

import { forwardRef, useState, useEffect, useRef } from "react";
import { cn } from "@/utils/cn";
import { AISparkleButton } from "./AISparkleButton";

type AITextareaProps = {
  label?: string;
  error?: string;
  hint?: string;
  onAIClick?: () => void;
  isAILoading?: boolean;
  showAIButton?: boolean;
  autoResize?: boolean;
  maxHeight?: number;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const AITextarea = forwardRef<HTMLTextAreaElement, AITextareaProps>(
  (
    {
      label,
      error,
      hint,
      onAIClick,
      isAILoading = false,
      showAIButton = true,
      autoResize = false,
      maxHeight = 300,
      className,
      id,
      value,
      ...props
    },
    ref
  ) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");
    const [isFocused, setIsFocused] = useState(false);
    const internalRef = useRef<HTMLTextAreaElement>(null);
    const textareaRef = (ref as React.RefObject<HTMLTextAreaElement>) || internalRef;

    useEffect(() => {
      if (autoResize && textareaRef.current) {
        textareaRef.current.style.height = "auto";
        const scrollHeight = textareaRef.current.scrollHeight;
        textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
      }
    }, [value, autoResize, maxHeight, textareaRef]);

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="mb-1 block text-small font-medium text-neutral-700"
          >
            {label}
          </label>
        )}
        <div
          className={cn(
            "relative rounded-sm border bg-white transition-colors",
            isFocused
              ? "border-primary ring-1 ring-primary"
              : "border-neutral-200",
            error && "border-red-500 focus-within:border-red-500 focus-within:ring-red-500"
          )}
        >
          <textarea
            ref={textareaRef}
            id={textareaId}
            value={value}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            className={cn(
              "w-full border-0 bg-transparent px-3 py-2 text-body outline-none",
              "placeholder:text-neutral-400",
              "disabled:cursor-not-allowed disabled:text-neutral-400",
              autoResize && "resize-none overflow-hidden",
              showAIButton && "pr-12",
              className
            )}
            {...props}
          />
          {showAIButton && (
            <div className="absolute bottom-2 right-2">
              <AISparkleButton
                onClick={onAIClick}
                isLoading={isAILoading}
                size="sm"
                disabled={props.disabled}
              />
            </div>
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

AITextarea.displayName = "AITextarea";
