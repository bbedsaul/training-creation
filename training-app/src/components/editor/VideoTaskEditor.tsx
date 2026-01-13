"use client";

import { useState, useEffect } from "react";
import { ExternalLink, Play } from "lucide-react";
import { Task } from "@/types";
import { AIInput, Input, FormGroup } from "@/components/ui";

type VideoTaskEditorProps = {
  task: Task;
  onChange: (config: Record<string, unknown>) => void;
};

export function VideoTaskEditor({ task, onChange }: VideoTaskEditorProps) {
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
    // TODO: Implement AI title suggestion based on video URL
    console.log("AI title suggestion for video:", url);
  };

  // Extract video ID for preview (basic YouTube detection)
  const getYouTubeId = (videoUrl: string): string | null => {
    const match = videoUrl.match(
      /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
    );
    return match ? match[1] : null;
  };

  const youtubeId = getYouTubeId(url);

  return (
    <div className="space-y-6">
      <FormGroup>
        <AIInput
          label="Video Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onAIClick={handleAITitleSuggestion}
          placeholder="Enter video title..."
        />
      </FormGroup>

      <FormGroup>
        <Input
          label="Video URL"
          value={url}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
          leftElement={<ExternalLink className="h-4 w-4" />}
        />
        <p className="mt-1 text-small text-neutral-500">
          Supports YouTube, Vimeo, and other video platforms
        </p>
      </FormGroup>

      <FormGroup>
        <Input
          label="Duration (minutes)"
          type="number"
          value={duration}
          onChange={(e) => handleDurationChange(e.target.value)}
          placeholder="e.g., 15"
          min={1}
        />
      </FormGroup>

      {/* Video Preview */}
      {youtubeId && (
        <div className="overflow-hidden rounded-md border border-neutral-200">
          <div className="relative aspect-video bg-neutral-900">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title="Video preview"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      )}

      {!url && (
        <div className="flex flex-col items-center justify-center rounded-md border-2 border-dashed border-neutral-200 p-8 text-center">
          <Play className="mb-3 h-12 w-12 text-neutral-300" />
          <p className="text-body text-neutral-500">
            Enter a video URL above to see a preview
          </p>
        </div>
      )}
    </div>
  );
}
