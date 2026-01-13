"use client";

import { useState, useEffect } from "react";
import { Task } from "@/types";
import { AIInput, FormGroup } from "@/components/ui";
import { RichTextEditor } from "./RichTextEditor";
import { AIContentAssistPanel } from "./AIContentAssistPanel";

type DocumentTaskEditorProps = {
  task: Task;
  onChange: (config: Record<string, unknown>) => void;
};

export function DocumentTaskEditor({ task, onChange }: DocumentTaskEditorProps) {
  const [title, setTitle] = useState(task.title || "");
  const [content, setContent] = useState(task.config?.content || "");
  const [showAIPanel, setShowAIPanel] = useState(false);

  useEffect(() => {
    setTitle(task.title || "");
    setContent(task.config?.content || "");
  }, [task]);

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    onChange({ content: newContent });
  };

  const handleAITitleSuggestion = async () => {
    // TODO: Implement AI title suggestion
    console.log("AI title suggestion requested");
  };

  const handleAIAction = async (action: string, selectedText?: string) => {
    // TODO: Implement AI actions
    console.log("AI action:", action, selectedText);
    setShowAIPanel(false);
  };

  return (
    <div className="space-y-6">
      <FormGroup>
        <AIInput
          label="Document Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onAIClick={handleAITitleSuggestion}
          placeholder="Enter document title..."
        />
      </FormGroup>

      <div className="relative">
        <label className="mb-1.5 block text-small font-medium text-neutral-700">
          Content
        </label>
        <RichTextEditor
          content={content}
          onChange={handleContentChange}
          onAIClick={() => setShowAIPanel(true)}
          placeholder="Start writing your document content..."
        />
      </div>

      {showAIPanel && (
        <AIContentAssistPanel
          onClose={() => setShowAIPanel(false)}
          onAction={handleAIAction}
        />
      )}
    </div>
  );
}
