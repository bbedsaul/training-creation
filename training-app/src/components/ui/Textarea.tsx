"use client";

import { forwardRef, useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

type TextareaProps = {
  label?: string;
  error?: string;
  hint?: string;
  autoResize?: boolean;
  maxHeight?: number;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      hint,
      autoResize = false,
      maxHeight = 300,
      className,
      id,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");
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
        <textarea
          ref={textareaRef}
          id={textareaId}
          value={value}
          onChange={onChange}
          className={cn(
            "w-full rounded-sm border bg-white px-3 py-2 text-body transition-colors",
            "placeholder:text-neutral-400",
            "focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
            "disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-400",
            autoResize && "resize-none overflow-hidden",
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500"
              : "border-neutral-200",
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-small text-red-500">{error}</p>}
        {hint && !error && (
          <p className="mt-1 text-small text-neutral-400">{hint}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
