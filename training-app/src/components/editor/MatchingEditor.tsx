"use client";

import { useState } from "react";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { AssessmentQuestion } from "@/types";
import { AITextarea, Input, Button, FormGroup } from "@/components/ui";

type MatchPair = {
  id: string;
  left: string;
  right: string;
};

type MatchingEditorProps = {
  question: AssessmentQuestion;
  onChange: (updates: Partial<AssessmentQuestion>) => void;
};

export function MatchingEditor({ question, onChange }: MatchingEditorProps) {
  const [pairs, setPairs] = useState<MatchPair[]>(() => {
    // Parse existing options into pairs
    const options = question.options || [];
    if (options.length >= 2) {
      return options.map((opt) => ({
        id: opt.id,
        left: opt.label,
        right: opt.value,
      }));
    }
    return [
      { id: "1", left: "", right: "" },
      { id: "2", left: "", right: "" },
    ];
  });

  const handlePromptChange = (prompt: string) => {
    onChange({ prompt });
  };

  const handlePairChange = (
    pairId: string,
    field: "left" | "right",
    value: string
  ) => {
    const updated = pairs.map((pair) =>
      pair.id === pairId ? { ...pair, [field]: value } : pair
    );
    setPairs(updated);
    onChange({
      options: updated.map((p) => ({ id: p.id, label: p.left, value: p.right })),
    });
  };

  const handleAddPair = () => {
    const newPair: MatchPair = {
      id: `pair-${Date.now()}`,
      left: "",
      right: "",
    };
    const updated = [...pairs, newPair];
    setPairs(updated);
    onChange({
      options: updated.map((p) => ({ id: p.id, label: p.left, value: p.right })),
    });
  };

  const handleRemovePair = (pairId: string) => {
    if (pairs.length <= 2) return;
    const updated = pairs.filter((pair) => pair.id !== pairId);
    setPairs(updated);
    onChange({
      options: updated.map((p) => ({ id: p.id, label: p.left, value: p.right })),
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
          placeholder="Instructions for matching (e.g., 'Match the terms with their definitions')"
          rows={2}
        />
      </FormGroup>

      <div>
        <label className="mb-3 block text-small font-medium text-neutral-700">
          Matching Pairs
        </label>

        <div className="mb-2 grid grid-cols-[auto,1fr,1fr,auto] gap-2 text-caption font-medium text-neutral-500">
          <div className="w-8" />
          <div>Left Column</div>
          <div>Right Column</div>
          <div className="w-8" />
        </div>

        <div className="space-y-2">
          {pairs.map((pair, index) => (
            <div
              key={pair.id}
              className="grid grid-cols-[auto,1fr,1fr,auto] items-center gap-2"
            >
              <button
                className="cursor-grab text-neutral-300 hover:text-neutral-500"
                aria-label="Drag to reorder"
              >
                <GripVertical className="h-4 w-4" />
              </button>

              <Input
                value={pair.left}
                onChange={(e) =>
                  handlePairChange(pair.id, "left", e.target.value)
                }
                placeholder={`Item ${index + 1}`}
              />

              <Input
                value={pair.right}
                onChange={(e) =>
                  handlePairChange(pair.id, "right", e.target.value)
                }
                placeholder={`Match ${index + 1}`}
              />

              {pairs.length > 2 && (
                <button
                  onClick={() => handleRemovePair(pair.id)}
                  className="text-neutral-400 hover:text-red-500"
                  aria-label="Remove pair"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              {pairs.length <= 2 && <div className="w-4" />}
            </div>
          ))}
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleAddPair}
          className="mt-2"
        >
          <Plus className="mr-1.5 h-4 w-4" />
          Add Pair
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
