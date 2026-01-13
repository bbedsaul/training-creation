"use client";

import { useState } from "react";
import { Sparkles, Plus, Check } from "lucide-react";
import {
  Modal,
  ModalHeader,
  ModalContent,
  ModalFooter,
  Button,
  Input,
  Select,
  Textarea,
  Checkbox,
} from "@/components/ui";
import { useAIAssessment } from "@/hooks/useAIAssessment";
import { cn } from "@/utils/cn";

type AIQuestionGeneratorProps = {
  isOpen: boolean;
  onClose: () => void;
  onAddQuestions: (questions: GeneratedQuestion[]) => void;
  defaultTopic?: string;
  defaultContent?: string;
};

type GeneratedQuestion = {
  id: string;
  type: string;
  question: string;
  options?: Array<{
    id: string;
    text: string;
    isCorrect: boolean;
  }>;
  correctAnswer?: string | boolean;
  explanation?: string;
  points: number;
};

const QUESTION_TYPES = [
  { value: "multiple_choice", label: "Multiple Choice" },
  { value: "true_false", label: "True/False" },
  { value: "fill_in_blank", label: "Fill in the Blank" },
  { value: "multi_select", label: "Multi-Select" },
];

const DIFFICULTY_OPTIONS = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

export function AIQuestionGenerator({
  isOpen,
  onClose,
  onAddQuestions,
  defaultTopic = "",
  defaultContent = "",
}: AIQuestionGeneratorProps) {
  const [topic, setTopic] = useState(defaultTopic);
  const [content, setContent] = useState(defaultContent);
  const [questionCount, setQuestionCount] = useState(5);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["multiple_choice", "true_false"]);
  const [selectedQuestions, setSelectedQuestions] = useState<Set<string>>(new Set());

  const { questions, isLoading, error, generateQuestions, clearQuestions } = useAIAssessment();

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    await generateQuestions({
      topic,
      content: content || undefined,
      questionCount,
      questionTypes: selectedTypes,
      difficulty,
    });
  };

  const toggleQuestionType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((t) => t !== type)
        : [...prev, type]
    );
  };

  const toggleQuestion = (id: string) => {
    setSelectedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectAll = () => {
    setSelectedQuestions(new Set(questions.map((q) => q.id)));
  };

  const handleAddSelected = () => {
    const selected = questions.filter((q) => selectedQuestions.has(q.id));
    onAddQuestions(selected);
    handleClose();
  };

  const handleClose = () => {
    clearQuestions();
    setSelectedQuestions(new Set());
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="xl">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-white">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="text-h3">AI Question Generator</span>
            <p className="text-small text-neutral-500">
              Generate assessment questions using AI
            </p>
          </div>
        </div>
      </ModalHeader>

      <ModalContent className="max-h-[70vh] overflow-y-auto">
        {questions.length === 0 ? (
          <div className="space-y-6">
            {/* Topic Input */}
            <div>
              <Input
                label="Topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Workplace Safety Procedures"
              />
            </div>

            {/* Optional Content */}
            <div>
              <Textarea
                label="Reference Content (Optional)"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste content to base questions on..."
                rows={4}
                hint="AI will generate questions based on this content"
              />
            </div>

            {/* Settings */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Number of Questions"
                type="number"
                min={1}
                max={20}
                value={questionCount.toString()}
                onChange={(e) => setQuestionCount(parseInt(e.target.value) || 5)}
              />
              <Select
                label="Difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as "easy" | "medium" | "hard")}
                options={DIFFICULTY_OPTIONS}
              />
            </div>

            {/* Question Types */}
            <div>
              <label className="mb-2 block text-body font-medium text-navy-900">
                Question Types
              </label>
              <div className="flex flex-wrap gap-2">
                {QUESTION_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => toggleQuestionType(type.value)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-small font-medium transition-colors",
                      selectedTypes.includes(type.value)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                    )}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="rounded-md bg-red-50 p-3">
                <p className="text-small text-red-600">{error}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Header with actions */}
            <div className="flex items-center justify-between">
              <p className="text-body text-neutral-600">
                {questions.length} questions generated
              </p>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={selectAll}>
                  Select All
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    clearQuestions();
                    setSelectedQuestions(new Set());
                  }}
                >
                  Generate New
                </Button>
              </div>
            </div>

            {/* Question List */}
            <div className="space-y-3">
              {questions.map((question, index) => (
                <QuestionPreview
                  key={question.id}
                  question={question}
                  index={index + 1}
                  isSelected={selectedQuestions.has(question.id)}
                  onToggle={() => toggleQuestion(question.id)}
                />
              ))}
            </div>
          </div>
        )}
      </ModalContent>

      <ModalFooter>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        {questions.length === 0 ? (
          <Button
            onClick={handleGenerate}
            disabled={!topic.trim() || selectedTypes.length === 0 || isLoading}
            isLoading={isLoading}
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Questions
          </Button>
        ) : (
          <Button
            onClick={handleAddSelected}
            disabled={selectedQuestions.size === 0}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add {selectedQuestions.size} Question{selectedQuestions.size !== 1 ? "s" : ""}
          </Button>
        )}
      </ModalFooter>
    </Modal>
  );
}

function QuestionPreview({
  question,
  index,
  isSelected,
  onToggle,
}: {
  question: GeneratedQuestion;
  index: number;
  isSelected: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(e) => e.key === "Enter" && onToggle()}
      className={cn(
        "cursor-pointer rounded-lg border bg-white p-4 transition-colors",
        isSelected ? "border-primary bg-primary/5" : "border-neutral-200 hover:border-neutral-300"
      )}
    >
      <div className="flex gap-3">
        <Checkbox checked={isSelected} onChange={onToggle} />
        <div className="flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="text-caption font-medium text-primary">
              Q{index}
            </span>
            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-caption text-neutral-600">
              {question.type.replace("_", " ")}
            </span>
            <span className="text-caption text-neutral-400">
              {question.points} pts
            </span>
          </div>
          <p className="text-body text-navy-900">{question.question}</p>
          {question.options && (
            <div className="mt-2 space-y-1">
              {question.options.map((option) => (
                <div
                  key={option.id}
                  className={cn(
                    "flex items-center gap-2 text-small",
                    option.isCorrect ? "text-green-600" : "text-neutral-500"
                  )}
                >
                  {option.isCorrect && <Check className="h-3 w-3" />}
                  <span>{option.text}</span>
                </div>
              ))}
            </div>
          )}
          {question.explanation && (
            <p className="mt-2 text-small italic text-neutral-500">
              {question.explanation}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
