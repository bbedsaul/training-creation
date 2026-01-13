"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui";
import { PromptInput } from "./PromptInput";
import { KnowledgeSourceSelector } from "./KnowledgeSourceSelector";
import { GenerateButton } from "./GenerateButton";
import { GeneratingState } from "./GeneratingState";
import { cn } from "@/utils/cn";

type AIFormProps = {
  onGenerate?: (result: GenerationResult) => void;
  className?: string;
};

export type GenerationResult = {
  id: string;
  title: string;
  description: string;
  modules: GeneratedModule[];
};

export type GeneratedModule = {
  id: string;
  title: string;
  description: string;
  order: number;
  stickies: GeneratedSticky[];
};

export type GeneratedSticky = {
  id: string;
  title: string;
  order: number;
  tasks: GeneratedTask[];
};

export type GeneratedTask = {
  id: string;
  title: string;
  type: string;
  order: number;
  content?: string;
};

export function AIForm({ onGenerate, className }: AIFormProps) {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState<string>("");
  const [generationProgress, setGenerationProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please describe the training you want to create");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGenerationProgress(0);

    try {
      // Simulate progressive status updates
      const statusUpdates = [
        { status: "Analyzing your prompt...", progress: 10 },
        { status: "Gathering knowledge sources...", progress: 20 },
        { status: "Generating training structure...", progress: 40 },
        { status: "Creating module content...", progress: 60 },
        { status: "Generating tasks and activities...", progress: 80 },
        { status: "Finalizing content...", progress: 95 },
      ];

      // Start the API call
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt.trim(),
          knowledgeSourceIds: selectedSourceIds,
        }),
      });

      // Simulate progress updates while waiting
      for (const update of statusUpdates) {
        setGenerationStatus(update.status);
        setGenerationProgress(update.progress);
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Generation failed");
      }

      const result = await response.json();
      setGenerationProgress(100);
      setGenerationStatus("Complete!");

      if (onGenerate) {
        onGenerate(result.data);
      } else {
        // Navigate to review page with generated content
        router.push(`/ai/review?id=${result.data.id}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  if (isGenerating) {
    return (
      <GeneratingState
        status={generationStatus}
        progress={generationProgress}
        className={className}
      />
    );
  }

  return (
    <Card className={cn("p-6", className)}>
      <div className="space-y-6">
        <PromptInput
          value={prompt}
          onChange={(value) => {
            setPrompt(value);
            if (error) setError(null);
          }}
          label="Describe your training"
          placeholder="Example: Create a comprehensive training on workplace safety that covers hazard identification, emergency procedures, and proper use of PPE. Include assessments after each module."
          hint="Be specific about the topic, audience, and desired outcomes for best results"
          error={error ?? undefined}
          maxLength={2000}
        />

        <KnowledgeSourceSelector
          selectedIds={selectedSourceIds}
          onSelectionChange={setSelectedSourceIds}
        />

        <div className="flex justify-end pt-2">
          <GenerateButton
            onClick={handleGenerate}
            disabled={!prompt.trim()}
            isLoading={isGenerating}
          />
        </div>
      </div>
    </Card>
  );
}
