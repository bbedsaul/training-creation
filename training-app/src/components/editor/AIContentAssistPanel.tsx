"use client";

import { useState } from "react";
import {
  X,
  Sparkles,
  Expand,
  RefreshCw,
  FileText,
  Wand2,
} from "lucide-react";
import { Button, Textarea } from "@/components/ui";
import { cn } from "@/utils/cn";

type AIAction = {
  id: string;
  icon: React.ReactNode;
  label: string;
  description: string;
};

const aiActions: AIAction[] = [
  {
    id: "generate",
    icon: <Wand2 className="h-5 w-5" />,
    label: "Generate Content",
    description: "Create new content based on a prompt",
  },
  {
    id: "expand",
    icon: <Expand className="h-5 w-5" />,
    label: "Expand Selection",
    description: "Add more detail to selected text",
  },
  {
    id: "rewrite",
    icon: <RefreshCw className="h-5 w-5" />,
    label: "Rewrite & Improve",
    description: "Enhance clarity and readability",
  },
  {
    id: "summarize",
    icon: <FileText className="h-5 w-5" />,
    label: "Summarize",
    description: "Create a concise summary",
  },
];

type AIContentAssistPanelProps = {
  onClose: () => void;
  onAction: (action: string, prompt?: string) => Promise<void>;
  selectedText?: string;
};

export function AIContentAssistPanel({
  onClose,
  onAction,
  selectedText,
}: AIContentAssistPanelProps) {
  const [prompt, setPrompt] = useState("");
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAction = async (actionId: string) => {
    try {
      setIsLoading(true);
      setSelectedAction(actionId);
      await onAction(actionId, actionId === "generate" ? prompt : selectedText);
    } finally {
      setIsLoading(false);
      setSelectedAction(null);
    }
  };

  return (
    <div className="rounded-md border border-accent/30 bg-accent/5 p-4">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          <h3 className="text-body font-medium text-navy-900">AI Assistant</h3>
        </div>
        <button
          onClick={onClose}
          className="rounded p-1 text-neutral-400 hover:bg-white hover:text-neutral-600"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Custom prompt input */}
      <div className="mb-4">
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe what you want to generate..."
          rows={3}
          className="bg-white"
        />
        <Button
          onClick={() => handleAction("generate")}
          isLoading={isLoading && selectedAction === "generate"}
          disabled={!prompt.trim() || isLoading}
          className="mt-2"
          fullWidth
        >
          <Wand2 className="mr-2 h-4 w-4" />
          Generate
        </Button>
      </div>

      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-accent/20" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-accent/5 px-3 text-small text-neutral-500">
            or use quick actions
          </span>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid gap-2 sm:grid-cols-2">
        {aiActions.slice(1).map((action) => (
          <button
            key={action.id}
            onClick={() => handleAction(action.id)}
            disabled={isLoading}
            className={cn(
              "flex items-start gap-3 rounded-md border border-neutral-200 bg-white p-3 text-left transition-all hover:border-accent hover:bg-accent/5",
              isLoading && selectedAction === action.id && "opacity-50"
            )}
          >
            <div className="flex-shrink-0 text-accent">{action.icon}</div>
            <div>
              <p className="text-small font-medium text-navy-900">
                {action.label}
              </p>
              <p className="text-caption text-neutral-500">
                {action.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {selectedText && (
        <p className="mt-4 rounded bg-white p-2 text-small text-neutral-500">
          Selected: &ldquo;{selectedText.slice(0, 100)}
          {selectedText.length > 100 ? "..." : ""}&rdquo;
        </p>
      )}
    </div>
  );
}
