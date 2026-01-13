"use client";

import { useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { Module, Sticky, Task, TaskType } from "@/types";
import { useTrainingEditor, useModal, useToast } from "@/hooks";
import { Spinner } from "@/components/ui";
import {
  EditorLayout,
  EditorHeader,
  EditorActionBar,
  ModuleTree,
  AddModuleModal,
  AddStickyModal,
  AddTaskSheet,
} from "@/components/editor";

export default function TrainingEditorPage() {
  const params = useParams();
  const router = useRouter();
  const toast = useToast();
  const trainingId = params.id as string;

  const {
    training,
    modules,
    isLoading,
    error,
    isSaving,
    hasUnsavedChanges,
    updateTraining,
    saveTraining,
    addModule,
    addSticky,
    addTask,
  } = useTrainingEditor(trainingId);

  // Modal states
  const addModuleModal = useModal();
  const addStickyModal = useModal();
  const addTaskSheet = useModal();

  // Local state
  const [selectedTaskId, setSelectedTaskId] = useState<string>();
  const [selectedModuleId, setSelectedModuleId] = useState<string>();
  const [selectedStickyId, setSelectedStickyId] = useState<string>();

  // Handlers
  const handleSave = useCallback(async () => {
    try {
      await saveTraining();
      toast.success({ title: "Changes saved" });
    } catch {
      toast.error({ title: "Failed to save changes" });
    }
  }, [saveTraining, toast]);

  const handlePreview = useCallback(() => {
    router.push(`/trainings/${trainingId}/preview`);
  }, [router, trainingId]);

  const handleHistory = useCallback(() => {
    // TODO: Implement version history
    toast.info({ title: "Version history coming soon" });
  }, [toast]);

  const handleShare = useCallback(() => {
    // TODO: Implement sharing
    toast.info({ title: "Sharing coming soon" });
  }, [toast]);

  const handleSubmit = useCallback(() => {
    // TODO: Implement submit for review
    toast.info({ title: "Submit for review coming soon" });
  }, [toast]);

  const handleTitleChange = useCallback(
    (title: string) => {
      updateTraining({ title });
    },
    [updateTraining]
  );

  const handleDescriptionChange = useCallback(
    (description: string) => {
      updateTraining({ description });
    },
    [updateTraining]
  );

  const handleAddModule = useCallback(async (title: string, description: string) => {
    try {
      await addModule(title, description);
      toast.success({ title: "Module added" });
    } catch {
      toast.error({ title: "Failed to add module" });
    }
  }, [addModule, toast]);

  const handleAddSticky = useCallback(
    async (title: string, description: string) => {
      if (!selectedModuleId) return;
      try {
        await addSticky(selectedModuleId, title, description);
        toast.success({ title: "Sticky added" });
      } catch {
        toast.error({ title: "Failed to add sticky" });
      }
    },
    [addSticky, selectedModuleId, toast]
  );

  const handleAddTask = useCallback(
    async (type: TaskType) => {
      if (!selectedStickyId) return;
      try {
        const taskTitle = `New ${type.charAt(0).toUpperCase() + type.slice(1)} Task`;
        const task = await addTask(selectedStickyId, type, taskTitle);
        setSelectedTaskId(task.id);
        toast.success({ title: "Task added" });
      } catch {
        toast.error({ title: "Failed to add task" });
      }
    },
    [addTask, selectedStickyId, toast]
  );

  const handleOpenAddSticky = useCallback((moduleId: string) => {
    setSelectedModuleId(moduleId);
    addStickyModal.open();
  }, [addStickyModal]);

  const handleOpenAddTask = useCallback((stickyId: string) => {
    setSelectedStickyId(stickyId);
    addTaskSheet.open();
  }, [addTaskSheet]);

  const handleEditTask = useCallback((task: Task) => {
    setSelectedTaskId(task.id);
    // TODO: Open task editor panel
  }, []);

  const handleTaskOptions = useCallback((task: Task) => {
    // TODO: Show task options
    console.log("Task options:", task);
  }, []);

  const handleStickyOptions = useCallback((sticky: Sticky) => {
    // TODO: Show sticky options
    console.log("Sticky options:", sticky);
  }, []);

  const handleModuleOptions = useCallback((module: Module) => {
    // TODO: Show module options
    console.log("Module options:", module);
  }, []);

  // Get selected module title for sticky modal
  const selectedModule = modules.find((m) => m.id === selectedModuleId);
  const selectedSticky = modules
    .flatMap((m) => m.stickies || [])
    .find((s) => s.id === selectedStickyId);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !training) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <p className="text-h3 text-navy-900">Training not found</p>
          <p className="mt-2 text-body text-neutral-500">
            {error?.message || "The training you're looking for doesn't exist."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <EditorLayout
        header={
          <EditorHeader
            training={training}
            onTitleChange={handleTitleChange}
            onDescriptionChange={handleDescriptionChange}
            isSaving={isSaving}
          />
        }
        actionBar={
          <EditorActionBar
            training={training}
            onSave={handleSave}
            onPreview={handlePreview}
            onHistory={handleHistory}
            onShare={handleShare}
            onSubmit={handleSubmit}
            isSaving={isSaving}
            hasUnsavedChanges={hasUnsavedChanges}
          />
        }
        moduleTree={
          <ModuleTree
            modules={modules}
            onAddModule={addModuleModal.open}
            onAddSticky={handleOpenAddSticky}
            onAddTask={handleOpenAddTask}
            onEditTask={handleEditTask}
            onTaskOptions={handleTaskOptions}
            onStickyOptions={handleStickyOptions}
            onModuleOptions={handleModuleOptions}
            selectedTaskId={selectedTaskId}
          />
        }
      >
        {/* Task editor panel will go here */}
      </EditorLayout>

      <AddModuleModal
        isOpen={addModuleModal.isOpen}
        onClose={addModuleModal.close}
        onAdd={handleAddModule}
      />

      <AddStickyModal
        isOpen={addStickyModal.isOpen}
        onClose={addStickyModal.close}
        onAdd={handleAddSticky}
        moduleTitle={selectedModule?.title}
      />

      <AddTaskSheet
        isOpen={addTaskSheet.isOpen}
        onClose={addTaskSheet.close}
        onSelect={handleAddTask}
        stickyTitle={selectedSticky?.title}
      />
    </>
  );
}
