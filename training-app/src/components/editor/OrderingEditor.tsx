"use client";

import { useState } from "react";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { AssessmentQuestion, QuestionOption } from "@/types";
import { AITextarea, Input, Button, FormGroup } from "@/components/ui";

type OrderingEditorProps = {
  question: AssessmentQuestion;
  onChange: (updates: Partial<AssessmentQuestion>) => void;
};

export function OrderingEditor({ question, onChange }: OrderingEditorProps) {
  const [items, setItems] = useState<QuestionOption[]>(() => {
    const options = question.options || [];
    if (options.length >= 2) {
      return options;
    }
    return [
      { id: "1", label: "1", value: "" },
      { id: "2", label: "2", value: "" },
      { id: "3", label: "3", value: "" },
    ];
  });

  const handlePromptChange = (prompt: string) => {
    onChange({ prompt });
  };

  const handleItemChange = (itemId: string, value: string) => {
    const updated = items.map((item) =>
      item.id === itemId ? { ...item, value } : item
    );
    setItems(updated);
    onChange({
      options: updated,
      correct_answer: updated.map((item) => item.id),
    });
  };

  const handleAddItem = () => {
    const newItem: QuestionOption = {
      id: `item-${Date.now()}`,
      label: String(items.length + 1),
      value: "",
    };
    const updated = [...items, newItem];
    setItems(updated);
    onChange({
      options: updated,
      correct_answer: updated.map((item) => item.id),
    });
  };

  const handleRemoveItem = (itemId: string) => {
    if (items.length <= 2) return;
    const updated = items
      .filter((item) => item.id !== itemId)
      .map((item, index) => ({
        ...item,
        label: String(index + 1),
      }));
    setItems(updated);
    onChange({
      options: updated,
      correct_answer: updated.map((item) => item.id),
    });
  };

  const handleAISuggestion = async () => {
    // TODO: Implement AI suggestion
    console.log("AI suggestion requested");
  };

  return (
    <div className="space-y-6">
      <FormGroup>
        <AITextarea
          label="Instructions"
          value={question.prompt}
          onChange={(e) => handlePromptChange(e.target.value)}
          onAIClick={handleAISuggestion}
          placeholder="Instructions for ordering (e.g., 'Arrange the steps in chronological order')"
          rows={2}
        />
      </FormGroup>

      <div>
        <label className="mb-3 block text-small font-medium text-neutral-700">
          Items (in correct order)
        </label>
        <p className="mb-3 text-small text-neutral-500">
          Enter items in the correct order. They will be shuffled for learners.
        </p>

        <div className="space-y-2">
          {items.map((item, index) => (
            <div key={item.id} className="flex items-center gap-3">
              <button
                className="cursor-grab text-neutral-300 hover:text-neutral-500"
                aria-label="Drag to reorder"
              >
                <GripVertical className="h-4 w-4" />
              </button>

              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded bg-primary/10 text-caption font-semibold text-primary">
                {index + 1}
              </span>

              <Input
                value={item.value}
                onChange={(e) => handleItemChange(item.id, e.target.value)}
                placeholder={`Step ${index + 1}`}
                className="flex-1"
              />

              {items.length > 2 && (
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="text-neutral-400 hover:text-red-500"
                  aria-label="Remove item"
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
          onClick={handleAddItem}
          className="mt-2"
        >
          <Plus className="mr-1.5 h-4 w-4" />
          Add Item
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
