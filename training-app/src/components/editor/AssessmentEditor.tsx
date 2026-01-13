"use client";

import { useState, useEffect } from "react";
import { Task, AssessmentQuestion, QuestionType } from "@/types";
import { AIInput, FormGroup } from "@/components/ui";
import { AssessmentSettings } from "./AssessmentSettings";
import { QuestionsList } from "./QuestionsList";
import { AddQuestionSheet } from "./AddQuestionSheet";
import { useModal } from "@/hooks";

type AssessmentEditorProps = {
  task: Task;
  onChange: (config: Record<string, unknown>) => void;
};

export function AssessmentEditor({ task, onChange }: AssessmentEditorProps) {
  const [title, setTitle] = useState(task.title || "");
  const [questions, setQuestions] = useState<AssessmentQuestion[]>(
    task.questions || []
  );
  const [settings, setSettings] = useState({
    passingScore: task.config?.passing_score || 70,
    retryLimit: task.config?.retry_limit || 3,
    timeLimit: task.config?.time_limit || null,
    shuffleQuestions: task.config?.shuffle_questions || false,
  });
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>();

  const addQuestionSheet = useModal();

  useEffect(() => {
    setTitle(task.title || "");
    setQuestions(task.questions || []);
    setSettings({
      passingScore: task.config?.passing_score || 70,
      retryLimit: task.config?.retry_limit || 3,
      timeLimit: task.config?.time_limit || null,
      shuffleQuestions: task.config?.shuffle_questions || false,
    });
  }, [task]);

  const handleSettingsChange = (newSettings: Partial<typeof settings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    onChange({
      passing_score: updated.passingScore,
      retry_limit: updated.retryLimit,
      time_limit: updated.timeLimit,
      shuffle_questions: updated.shuffleQuestions,
    });
  };

  const handleAITitleSuggestion = async () => {
    // TODO: Implement AI title suggestion
    console.log("AI title suggestion requested");
  };

  const handleAddQuestion = (type: QuestionType) => {
    const newQuestion: AssessmentQuestion = {
      id: `temp-${Date.now()}`,
      task_id: task.id,
      type,
      prompt: "",
      options: [],
      correct_answer: type === "true_false" ? "true" : "",
      points: 1,
      order_index: questions.length,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const updatedQuestions = [...questions, newQuestion];
    setQuestions(updatedQuestions);
    setSelectedQuestionId(newQuestion.id);
    // TODO: Persist to database
  };

  const handleDeleteQuestion = (questionId: string) => {
    const updatedQuestions = questions.filter((q) => q.id !== questionId);
    setQuestions(updatedQuestions);
    if (selectedQuestionId === questionId) {
      setSelectedQuestionId(undefined);
    }
    // TODO: Persist to database
  };

  const handleDuplicateQuestion = (question: AssessmentQuestion) => {
    const duplicated: AssessmentQuestion = {
      ...question,
      id: `temp-${Date.now()}`,
      order_index: questions.length,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const updatedQuestions = [...questions, duplicated];
    setQuestions(updatedQuestions);
    setSelectedQuestionId(duplicated.id);
    // TODO: Persist to database
  };

  const handleSelectQuestion = (question: AssessmentQuestion) => {
    setSelectedQuestionId(question.id);
    // TODO: Open question editor
  };

  return (
    <div className="space-y-6">
      <FormGroup>
        <AIInput
          label="Assessment Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onAIClick={handleAITitleSuggestion}
          placeholder="Enter assessment title..."
        />
      </FormGroup>

      <AssessmentSettings
        passingScore={settings.passingScore}
        retryLimit={settings.retryLimit}
        timeLimit={settings.timeLimit}
        shuffleQuestions={settings.shuffleQuestions}
        onChange={handleSettingsChange}
      />

      <QuestionsList
        questions={questions}
        selectedQuestionId={selectedQuestionId}
        onSelectQuestion={handleSelectQuestion}
        onAddQuestion={addQuestionSheet.open}
        onDeleteQuestion={handleDeleteQuestion}
        onDuplicateQuestion={handleDuplicateQuestion}
      />

      <AddQuestionSheet
        isOpen={addQuestionSheet.isOpen}
        onClose={addQuestionSheet.close}
        onSelect={handleAddQuestion}
      />
    </div>
  );
}
