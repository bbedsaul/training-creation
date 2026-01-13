"use client";

import { useState, useCallback } from "react";

type Suggestion = {
  text: string;
  confidence: number;
};

type SuggestionParams = {
  fieldType: "title" | "description" | "content";
  context: string;
  currentValue?: string;
  parentContext?: {
    trainingTitle?: string;
    moduleTitle?: string;
    stickyTitle?: string;
  };
};

export function useAISuggestions() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSuggestions = useCallback(async (params: SuggestionParams) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/ai/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch suggestions");
      }

      const data = await response.json();
      setSuggestions(data.data || []);
      return data.data;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch suggestions";
      setError(message);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearSuggestions = useCallback(() => {
    setSuggestions([]);
    setError(null);
  }, []);

  return {
    suggestions,
    isLoading,
    error,
    fetchSuggestions,
    clearSuggestions,
  };
}
