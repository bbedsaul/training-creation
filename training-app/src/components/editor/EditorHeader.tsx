"use client";

import { useState, useEffect, useCallback } from "react";
import { Training } from "@/types";
import { AIInput, AITextarea } from "@/components/ui";

type EditorHeaderProps = {
  training: Training;
  onTitleChange: (title: string) => void;
  onDescriptionChange: (description: string) => void;
  isSaving?: boolean;
};

export function EditorHeader({
  training,
  onTitleChange,
  onDescriptionChange,
  isSaving,
}: EditorHeaderProps) {
  const [title, setTitle] = useState(training.title);
  const [description, setDescription] = useState(training.description);

  // Sync with prop changes
  useEffect(() => {
    setTitle(training.title);
    setDescription(training.description);
  }, [training.title, training.description]);

  // Debounced save for title
  const handleTitleChange = useCallback(
    (value: string) => {
      setTitle(value);
      onTitleChange(value);
    },
    [onTitleChange]
  );

  // Debounced save for description
  const handleDescriptionChange = useCallback(
    (value: string) => {
      setDescription(value);
      onDescriptionChange(value);
    },
    [onDescriptionChange]
  );

  const handleAITitleSuggestion = async () => {
    // TODO: Implement AI title suggestion
    console.log("AI title suggestion requested");
  };

  const handleAIDescriptionSuggestion = async () => {
    // TODO: Implement AI description suggestion
    console.log("AI description suggestion requested");
  };

  return (
    <div className="space-y-4 border-b border-neutral-200 pb-6">
      <div className="flex items-center gap-2">
        <AIInput
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          onAIClick={handleAITitleSuggestion}
          placeholder="Training title"
          className="flex-1 text-h1 font-bold"
        />
        {isSaving && (
          <span className="text-small text-neutral-400">Saving...</span>
        )}
      </div>

      <AITextarea
        value={description}
        onChange={(e) => handleDescriptionChange(e.target.value)}
        onAIClick={handleAIDescriptionSuggestion}
        placeholder="Add a description for this training..."
        rows={2}
        className="resize-none"
      />
    </div>
  );
}
