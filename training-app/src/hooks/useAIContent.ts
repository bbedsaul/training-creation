"use client";

import { useState, useCallback } from "react";

type ContentAction = "expand" | "rewrite" | "summarize";

export function useAIContent() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processContent = useCallback(
    async (action: ContentAction, content: string, context?: string) => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/ai/generate-content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, content, context }),
        });

        if (!response.ok) {
          throw new Error("Failed to process content");
        }

        const data = await response.json();
        return data.data?.content || "";
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to process content";
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const expand = useCallback(
    (content: string, context?: string) => processContent("expand", content, context),
    [processContent]
  );

  const rewrite = useCallback(
    (content: string, context?: string) => processContent("rewrite", content, context),
    [processContent]
  );

  const summarize = useCallback(
    (content: string) => processContent("summarize", content),
    [processContent]
  );

  return {
    expand,
    rewrite,
    summarize,
    isLoading,
    error,
  };
}
