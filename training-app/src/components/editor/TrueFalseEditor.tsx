"use client";

import { AssessmentQuestion } from "@/types";
import { AITextarea, Input, FormGroup } from "@/components/ui";
import { cn } from "@/utils/cn";

type TrueFalseEditorProps = {
  question: AssessmentQuestion;
  onChange: (updates: Partial<AssessmentQuestion>) => void;
};

export function TrueFalseEditor({ question, onChange }: TrueFalseEditorProps) {
  const handlePromptChange = (prompt: string) => {
    onChange({ prompt });
  };

  const handleAnswerChange = (answer: "true" | "false") => {
    onChange({ correct_answer: answer });
  };

  const handleAISuggestion = async () => {
    // TODO: Implement AI suggestion
    console.log("AI suggestion requested");
  };

  return (
    <div className="space-y-6">
      <FormGroup>
        <AITextarea
          label="Statement"
          value={question.prompt}
          onChange={(e) => handlePromptChange(e.target.value)}
          onAIClick={handleAISuggestion}
          placeholder="Enter a statement that is either true or false..."
          rows={3}
        />
      </FormGroup>

      <div>
        <label className="mb-3 block text-small font-medium text-neutral-700">
          Correct Answer
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleAnswerChange("true")}
            className={cn(
              "flex items-center justify-center rounded-md border-2 p-4 text-body font-medium transition-colors",
              question.correct_answer === "true"
                ? "border-green-500 bg-green-50 text-green-700"
                : "border-neutral-200 text-neutral-700 hover:border-neutral-300"
            )}
          >
            True
          </button>
          <button
            onClick={() => handleAnswerChange("false")}
            className={cn(
              "flex items-center justify-center rounded-md border-2 p-4 text-body font-medium transition-colors",
              question.correct_answer === "false"
                ? "border-red-500 bg-red-50 text-red-700"
                : "border-neutral-200 text-neutral-700 hover:border-neutral-300"
            )}
          >
            False
          </button>
        </div>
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
