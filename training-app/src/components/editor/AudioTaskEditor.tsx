"use client";

import { useState, useEffect } from "react";
import { ExternalLink, Headphones } from "lucide-react";
import { Task } from "@/types";
import { AIInput, Input, FormGroup } from "@/components/ui";

type AudioTaskEditorProps = {
  task: Task;
  onChange: (config: Record<string, unknown>) => void;
};

export function AudioTaskEditor({ task, onChange }: AudioTaskEditorProps) {
  const [url, setUrl] = useState(task.config?.url || "");
  const [title, setTitle] = useState(task.title || "");
  const [duration, setDuration] = useState<string>(
    task.config?.duration?.toString() || ""
  );

  useEffect(() => {
    setUrl(task.config?.url || "");
    setTitle(task.title || "");
    setDuration(task.config?.duration?.toString() || "");
  }, [task]);

  const handleUrlChange = (newUrl: string) => {
    setUrl(newUrl);
    onChange({ url: newUrl, duration: duration ? parseInt(duration) : undefined });
  };

  const handleDurationChange = (newDuration: string) => {
    setDuration(newDuration);
    onChange({ url, duration: newDuration ? parseInt(newDuration) : undefined });
  };

  const handleAITitleSuggestion = async () => {
    // TODO: Implement AI title suggestion
    console.log("AI title suggestion for audio:", url);
  };

  return (
    <div className="space-y-6">
      <FormGroup>
        <AIInput
          label="Audio Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onAIClick={handleAITitleSuggestion}
          placeholder="Enter audio title..."
        />
      </FormGroup>

      <FormGroup>
        <Input
          label="Audio URL"
          value={url}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder="https://example.com/audio.mp3"
          leftElement={<ExternalLink className="h-4 w-4" />}
        />
        <p className="mt-1 text-small text-neutral-500">
          Supports MP3, WAV, and other audio formats
        </p>
      </FormGroup>

      <FormGroup>
        <Input
          label="Duration (minutes)"
          type="number"
          value={duration}
          onChange={(e) => handleDurationChange(e.target.value)}
          placeholder="e.g., 10"
          min={1}
        />
      </FormGroup>

      {/* Audio Preview */}
      {url && (
        <div className="rounded-md border border-neutral-200 p-4">
          <audio controls className="w-full" src={url}>
            Your browser does not support the audio element.
          </audio>
        </div>
      )}

      {!url && (
        <div className="flex flex-col items-center justify-center rounded-md border-2 border-dashed border-neutral-200 p-8 text-center">
          <Headphones className="mb-3 h-12 w-12 text-neutral-300" />
          <p className="text-body text-neutral-500">
            Enter an audio URL above to see a preview
          </p>
        </div>
      )}
    </div>
  );
}
