"use client";

import { useState } from "react";
import { X, Sparkles, Loader2 } from "lucide-react";
import { Button } from "./Button";
import { Textarea } from "./Textarea";

type AICustomPromptModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (prompt: string) => void;
  isLoading?: boolean;
  title?: string;
  placeholder?: string;
  fieldName?: string;
};

export function AICustomPromptModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
  title = "Custom AI Prompt",
  placeholder = "Describe what you want the AI to generate...",
  fieldName,
}: AICustomPromptModalProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt.trim());
    }
  };

  const handleClose = () => {
    setPrompt("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative mx-4 w-full max-w-md rounded-lg bg-white p-6 shadow-elevated">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
              <Sparkles className="h-4 w-4 text-accent" />
            </div>
            <h2 className="text-h3 text-navy-900">{title}</h2>
          </div>
          <button
            onClick={handleClose}
            className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Context */}
        {fieldName && (
          <p className="mb-4 text-small text-neutral-400">
            Generating content for: <span className="font-medium">{fieldName}</span>
          </p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={placeholder}
            rows={4}
            autoFocus
            disabled={isLoading}
          />

          <div className="mt-4 flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={handleClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="accent"
              disabled={!prompt.trim() || isLoading}
              leftIcon={
                isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )
              }
            >
              {isLoading ? "Generating..." : "Generate"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
