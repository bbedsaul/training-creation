"use client";

import { useState, useEffect } from "react";
import { Code, ExternalLink } from "lucide-react";
import { Task } from "@/types";
import { Input, Textarea, FormGroup, Toggle } from "@/components/ui";

type EmbedTaskEditorProps = {
  task: Task;
  onChange: (config: Record<string, unknown>) => void;
};

export function EmbedTaskEditor({ task, onChange }: EmbedTaskEditorProps) {
  const [url, setUrl] = useState(task.config?.url || "");
  const [title, setTitle] = useState(task.title || "");
  const [embedCode, setEmbedCode] = useState("");
  const [useCustomCode, setUseCustomCode] = useState(false);

  useEffect(() => {
    setUrl(task.config?.url || "");
    setTitle(task.title || "");
  }, [task]);

  const handleUrlChange = (newUrl: string) => {
    setUrl(newUrl);
    onChange({ url: newUrl });
  };

  const handleEmbedCodeChange = (code: string) => {
    setEmbedCode(code);
    // Extract URL from iframe if present
    const match = code.match(/src=["']([^"']+)["']/);
    if (match) {
      onChange({ url: match[1], embedCode: code });
    }
  };

  return (
    <div className="space-y-6">
      <FormGroup>
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter embed title..."
        />
      </FormGroup>

      <div className="flex items-center justify-between rounded-md bg-neutral-50 p-3">
        <span className="text-small text-neutral-700">Use custom embed code</span>
        <Toggle
          checked={useCustomCode}
          onChange={(e) => setUseCustomCode(e.target.checked)}
        />
      </div>

      {useCustomCode ? (
        <FormGroup>
          <Textarea
            label="Embed Code"
            value={embedCode}
            onChange={(e) => handleEmbedCodeChange(e.target.value)}
            placeholder='<iframe src="..." width="100%" height="400"></iframe>'
            rows={6}
            className="font-mono text-small"
          />
          <p className="mt-1 text-small text-neutral-500">
            Paste the embed code from Google Slides, Figma, or other services
          </p>
        </FormGroup>
      ) : (
        <FormGroup>
          <Input
            label="Embed URL"
            value={url}
            onChange={(e) => handleUrlChange(e.target.value)}
            placeholder="https://docs.google.com/presentation/d/.../embed"
            leftElement={<ExternalLink className="h-4 w-4" />}
          />
          <p className="mt-1 text-small text-neutral-500">
            Enter the embed URL directly
          </p>
        </FormGroup>
      )}

      {/* Preview */}
      {(url || embedCode) && (
        <div className="overflow-hidden rounded-md border border-neutral-200">
          <div className="relative aspect-video bg-neutral-100">
            {useCustomCode && embedCode ? (
              <div
                className="absolute inset-0"
                dangerouslySetInnerHTML={{ __html: embedCode }}
              />
            ) : url ? (
              <iframe
                src={url}
                title="Embed preview"
                className="absolute inset-0 h-full w-full"
                allowFullScreen
              />
            ) : null}
          </div>
        </div>
      )}

      {!url && !embedCode && (
        <div className="flex flex-col items-center justify-center rounded-md border-2 border-dashed border-neutral-200 p-8 text-center">
          <Code className="mb-3 h-12 w-12 text-neutral-300" />
          <p className="text-body text-neutral-500">
            Enter a URL or embed code above to see a preview
          </p>
        </div>
      )}
    </div>
  );
}
