"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { AssessmentQuestion } from "@/types";
import { AITextarea, Input, Button, FormGroup, Toggle } from "@/components/ui";

type FillInBlankEditorProps = {
  question: AssessmentQuestion;
  onChange: (updates: Partial<AssessmentQuestion>) => void;
};

export function FillInBlankEditor({
  question,
  onChange,
}: FillInBlankEditorProps) {
  const [acceptedAnswers, setAcceptedAnswers] = useState<string[]>(
    Array.isArray(question.correct_answer)
      ? question.correct_answer
      : [question.correct_answer as string].filter(Boolean)
  );
  const [caseSensitive, setCaseSensitive] = useState(false);

  const handlePromptChange = (prompt: string) => {
    onChange({ prompt });
  };

  const handleAnswerChange = (index: number, value: string) => {
    const updated = [...acceptedAnswers];
    updated[index] = value;
    setAcceptedAnswers(updated);
    onChange({ correct_answer: updated });
  };

  const handleAddAnswer = () => {
    const updated = [...acceptedAnswers, ""];
    setAcceptedAnswers(updated);
    onChange({ correct_answer: updated });
  };

  const handleRemoveAnswer = (index: number) => {
    if (acceptedAnswers.length <= 1) return;
    const updated = acceptedAnswers.filter((_, i) => i !== index);
    setAcceptedAnswers(updated);
    onChange({ correct_answer: updated });
  };

  const handleAISuggestion = async () => {
    // TODO: Implement AI suggestion
    console.log("AI suggestion requested");
  };

  return (
    <div className="space-y-6">
      <FormGroup>
        <AITextarea
          label="Question with blank"
          value={question.prompt}
          onChange={(e) => handlePromptChange(e.target.value)}
          onAIClick={handleAISuggestion}
          placeholder="Enter your question. Use _____ to indicate the blank..."
          rows={3}
        />
        <p className="mt-1 text-small text-neutral-500">
          Use underscores (___) to indicate where the blank should appear
        </p>
      </FormGroup>

      <div>
        <label className="mb-3 block text-small font-medium text-neutral-700">
          Accepted Answers
        </label>
        <div className="space-y-2">
          {acceptedAnswers.map((answer, index) => (
            <div key={index} className="flex items-center gap-2">
              <Input
                value={answer}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                placeholder={
                  index === 0 ? "Primary answer" : "Alternative answer"
                }
                className="flex-1"
              />
              {acceptedAnswers.length > 1 && (
                <button
                  onClick={() => handleRemoveAnswer(index)}
                  className="text-neutral-400 hover:text-red-500"
                  aria-label="Remove answer"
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
          onClick={handleAddAnswer}
          className="mt-2"
        >
          <Plus className="mr-1.5 h-4 w-4" />
          Add Alternative Answer
        </Button>
      </div>

      <div className="flex items-center justify-between rounded-md bg-neutral-50 p-3">
        <div>
          <p className="text-small font-medium text-neutral-700">
            Case Sensitive
          </p>
          <p className="text-caption text-neutral-500">
            Require exact capitalization match
          </p>
        </div>
        <Toggle
          checked={caseSensitive}
          onChange={(e) => setCaseSensitive(e.target.checked)}
        />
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
