"use client";

import { useState } from "react";
import { Plus, Trash2, Sparkles, GripVertical } from "lucide-react";
import { AssessmentQuestion, QuestionOption } from "@/types";
import { AITextarea, Input, Button, FormGroup } from "@/components/ui";
import { cn } from "@/utils/cn";

type MultipleChoiceEditorProps = {
  question: AssessmentQuestion;
  onChange: (updates: Partial<AssessmentQuestion>) => void;
};

export function MultipleChoiceEditor({
  question,
  onChange,
}: MultipleChoiceEditorProps) {
  const [options, setOptions] = useState<QuestionOption[]>(
    question.options || [
      { id: "1", label: "A", value: "" },
      { id: "2", label: "B", value: "" },
    ]
  );

  const handlePromptChange = (prompt: string) => {
    onChange({ prompt });
  };

  const handleOptionChange = (optionId: string, value: string) => {
    const updated = options.map((opt) =>
      opt.id === optionId ? { ...opt, value } : opt
    );
    setOptions(updated);
    onChange({ options: updated });
  };

  const handleAddOption = () => {
    const labels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const newOption: QuestionOption = {
      id: `option-${Date.now()}`,
      label: labels[options.length] || `Option ${options.length + 1}`,
      value: "",
    };
    const updated = [...options, newOption];
    setOptions(updated);
    onChange({ options: updated });
  };

  const handleRemoveOption = (optionId: string) => {
    if (options.length <= 2) return;
    const updated = options.filter((opt) => opt.id !== optionId);
    setOptions(updated);
    onChange({ options: updated });
  };

  const handleCorrectAnswerChange = (optionId: string) => {
    onChange({ correct_answer: optionId });
  };

  const handleAIGenerate = async () => {
    // TODO: Implement AI option generation
    console.log("AI generate options requested");
  };

  return (
    <div className="space-y-6">
      <FormGroup>
        <AITextarea
          label="Question"
          value={question.prompt}
          onChange={(e) => handlePromptChange(e.target.value)}
          onAIClick={handleAIGenerate}
          placeholder="Enter your question..."
          rows={3}
        />
      </FormGroup>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="text-small font-medium text-neutral-700">
            Answer Options
          </label>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleAIGenerate}
            className="text-accent"
          >
            <Sparkles className="mr-1.5 h-4 w-4" />
            Generate Options
          </Button>
        </div>

        <div className="space-y-2">
          {options.map((option) => (
            <div
              key={option.id}
              className={cn(
                "flex items-center gap-3 rounded-md border p-3 transition-colors",
                question.correct_answer === option.id
                  ? "border-green-500 bg-green-50"
                  : "border-neutral-200"
              )}
            >
              <button
                className="cursor-grab text-neutral-300 hover:text-neutral-500"
                aria-label="Drag to reorder"
              >
                <GripVertical className="h-4 w-4" />
              </button>

              <button
                onClick={() => handleCorrectAnswerChange(option.id)}
                className={cn(
                  "flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 text-caption font-semibold transition-colors",
                  question.correct_answer === option.id
                    ? "border-green-500 bg-green-500 text-white"
                    : "border-neutral-300 text-neutral-500 hover:border-neutral-400"
                )}
              >
                {option.label}
              </button>

              <Input
                value={option.value}
                onChange={(e) => handleOptionChange(option.id, e.target.value)}
                placeholder={`Option ${option.label}`}
                className="flex-1"
              />

              {options.length > 2 && (
                <button
                  onClick={() => handleRemoveOption(option.id)}
                  className="text-neutral-400 hover:text-red-500"
                  aria-label="Remove option"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleAddOption}
          className="mt-2"
        >
          <Plus className="mr-1.5 h-4 w-4" />
          Add Option
        </Button>
      </div>

      <FormGroup>
        <Input
          label="Points"
          type="number"
          min={1}
          value={question.points}
          onChange={(e) => onChange({ points: parseInt(e.target.value) || 1 })}
        />
      </FormGroup>
    </div>
  );
}
