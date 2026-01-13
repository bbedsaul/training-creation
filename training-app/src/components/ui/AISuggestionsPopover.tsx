"use client";

import { useEffect, useRef } from "react";
import { X, RefreshCw, PenLine, Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";
import type { AISuggestion } from "@/types";

type AISuggestionsPopoverProps = {
  suggestions: AISuggestion[];
  isLoading?: boolean;
  isOpen: boolean;
  onClose: () => void;
  onSelect: (suggestion: AISuggestion) => void;
  onRegenerate?: () => void;
  onCustomPrompt?: () => void;
  className?: string;
};

export function AISuggestionsPopover({
  suggestions,
  isLoading = false,
  isOpen,
  onClose,
  onSelect,
  onRegenerate,
  onCustomPrompt,
  className,
}: AISuggestionsPopoverProps) {
  const popoverRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Close on escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={popoverRef}
      className={cn(
        "absolute z-50 mt-1 w-full max-w-md rounded-md border border-neutral-200 bg-white shadow-elevated",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 px-3 py-2">
        <span className="text-small font-medium text-accent">
          AI Suggestions
        </span>
        <button
          onClick={onClose}
          className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
          aria-label="Close suggestions"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Content */}
      <div className="max-h-64 overflow-y-auto p-2">
        {isLoading ? (
          <div className="flex items-center justify-center py-6">
            <Loader2 className="h-6 w-6 animate-spin text-accent" />
          </div>
        ) : suggestions.length === 0 ? (
          <p className="py-4 text-center text-small text-neutral-400">
            No suggestions available
          </p>
        ) : (
          <div className="space-y-1">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                onClick={() => onSelect(suggestion)}
                className={cn(
                  "w-full rounded px-3 py-2 text-left text-body transition-colors",
                  "hover:bg-accent/10 active:bg-accent/20"
                )}
              >
                {suggestion.content}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 border-t border-neutral-200 px-3 py-2">
        {onRegenerate && (
          <button
            onClick={onRegenerate}
            disabled={isLoading}
            className={cn(
              "flex items-center gap-1.5 rounded px-2 py-1 text-small text-neutral-700",
              "hover:bg-neutral-100 disabled:opacity-50"
            )}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Regenerate
          </button>
        )}
        {onCustomPrompt && (
          <button
            onClick={onCustomPrompt}
            className={cn(
              "flex items-center gap-1.5 rounded px-2 py-1 text-small text-neutral-700",
              "hover:bg-neutral-100"
            )}
          >
            <PenLine className="h-3.5 w-3.5" />
            Custom prompt
          </button>
        )}
      </div>
    </div>
  );
}
