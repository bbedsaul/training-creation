"use client";

import { useState, useCallback } from "react";

type QuestionType =
  | "multiple_choice"
  | "multi_select"
  | "true_false"
  | "fill_in_blank"
  | "matching"
  | "ordering";

type GeneratedQuestion = {
  id: string;
  type: QuestionType;
  question: string;
  options?: Array<{
    id: string;
    text: string;
    isCorrect: boolean;
  }>;
  correctAnswer?: string | boolean;
  explanation?: string;
  points: number;
};

type GenerateParams = {
  topic: string;
  content?: string;
  questionCount?: number;
  questionTypes?: string[];
  difficulty?: "easy" | "medium" | "hard";
};

export function useAIAssessment() {
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateQuestions = useCallback(async (params: GenerateParams) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/ai/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error("Failed to generate questions");
      }

      const data = await response.json();
      const generatedQuestions = data.data?.questions || [];
      setQuestions(generatedQuestions);
      return generatedQuestions;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate questions";
      setError(message);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearQuestions = useCallback(() => {
    setQuestions([]);
    setError(null);
  }, []);

  const updateQuestion = useCallback((id: string, updates: Partial<GeneratedQuestion>) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, ...updates } : q))
    );
  }, []);

  const removeQuestion = useCallback((id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  }, []);

  return {
    questions,
    isLoading,
    error,
    generateQuestions,
    clearQuestions,
    updateQuestion,
    removeQuestion,
  };
}
