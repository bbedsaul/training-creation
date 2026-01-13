"use client";

import { useState, useEffect, useCallback } from "react";
import { Training, Module, Sticky, Task, TaskType } from "@/types";
import { createClient } from "@/lib/supabase/client";

type UseTrainingEditorReturn = {
  training: Training | null;
  modules: Module[];
  isLoading: boolean;
  error: Error | null;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  // Training operations
  updateTraining: (updates: Partial<Training>) => Promise<void>;
  saveTraining: () => Promise<void>;
  // Module operations
  addModule: (title: string, description: string) => Promise<Module>;
  updateModule: (moduleId: string, updates: Partial<Module>) => Promise<void>;
  deleteModule: (moduleId: string) => Promise<void>;
  reorderModules: (moduleIds: string[]) => Promise<void>;
  // Sticky operations
  addSticky: (moduleId: string, title: string, description: string) => Promise<Sticky>;
  updateSticky: (stickyId: string, updates: Partial<Sticky>) => Promise<void>;
  deleteSticky: (stickyId: string) => Promise<void>;
  reorderStickies: (moduleId: string, stickyIds: string[]) => Promise<void>;
  // Task operations
  addTask: (stickyId: string, type: TaskType, title: string) => Promise<Task>;
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  reorderTasks: (stickyId: string, taskIds: string[]) => Promise<void>;
  // Refresh
  refresh: () => Promise<void>;
};

export function useTrainingEditor(trainingId: string): UseTrainingEditorReturn {
  const [training, setTraining] = useState<Training | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const fetchTraining = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();

      // Fetch training with all nested data
      const { data: trainingData, error: trainingError } = await supabase
        .from("trainings")
        .select("*")
        .eq("id", trainingId)
        .single();

      if (trainingError) throw trainingError;

      // Fetch modules
      const { data: modulesData, error: modulesError } = await supabase
        .from("modules")
        .select("*")
        .eq("training_id", trainingId)
        .order("order_index");

      if (modulesError) throw modulesError;

      // Fetch stickies for all modules
      const moduleIds = modulesData?.map((m) => m.id) || [];
      const { data: stickiesData, error: stickiesError } = await supabase
        .from("stickies")
        .select("*")
        .in("module_id", moduleIds.length > 0 ? moduleIds : [""])
        .order("order_index");

      if (stickiesError) throw stickiesError;

      // Fetch tasks for all stickies
      const stickyIds = stickiesData?.map((s) => s.id) || [];
      const { data: tasksData, error: tasksError } = await supabase
        .from("tasks")
        .select("*")
        .in("sticky_id", stickyIds.length > 0 ? stickyIds : [""])
        .order("order_index");

      if (tasksError) throw tasksError;

      // Organize data
      const stickiesMap = new Map<string, Sticky[]>();
      (stickiesData || []).forEach((sticky) => {
        const existing = stickiesMap.get(sticky.module_id) || [];
        existing.push({
          ...sticky,
          tasks: (tasksData || []).filter((t) => t.sticky_id === sticky.id),
        });
        stickiesMap.set(sticky.module_id, existing);
      });

      const organizedModules: Module[] = (modulesData || []).map((module) => ({
        ...module,
        stickies: stickiesMap.get(module.id) || [],
      }));

      setTraining(trainingData as Training);
      setModules(organizedModules);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to fetch training"));
    } finally {
      setIsLoading(false);
    }
  }, [trainingId]);

  useEffect(() => {
    fetchTraining();
  }, [fetchTraining]);

  const updateTraining = useCallback(
    async (updates: Partial<Training>) => {
      if (!training) return;
      setTraining({ ...training, ...updates });
      setHasUnsavedChanges(true);
    },
    [training]
  );

  const saveTraining = useCallback(async () => {
    if (!training || !hasUnsavedChanges) return;

    try {
      setIsSaving(true);
      const supabase = createClient();

      const { error } = await supabase
        .from("trainings")
        .update({
          title: training.title,
          description: training.description,
          updated_at: new Date().toISOString(),
        })
        .eq("id", training.id);

      if (error) throw error;
      setHasUnsavedChanges(false);
    } catch (err) {
      throw err instanceof Error ? err : new Error("Failed to save training");
    } finally {
      setIsSaving(false);
    }
  }, [training, hasUnsavedChanges]);

  const addModule = useCallback(
    async (title: string, description: string): Promise<Module> => {
      const supabase = createClient();
      const orderIndex = modules.length;

      const { data, error } = await supabase
        .from("modules")
        .insert({
          training_id: trainingId,
          title,
          description,
          order_index: orderIndex,
        })
        .select()
        .single();

      if (error) throw error;

      const newModule: Module = { ...data, stickies: [] };
      setModules((prev) => [...prev, newModule]);
      return newModule;
    },
    [trainingId, modules.length]
  );

  const updateModule = useCallback(
    async (moduleId: string, updates: Partial<Module>) => {
      const supabase = createClient();

      const { error } = await supabase
        .from("modules")
        .update(updates)
        .eq("id", moduleId);

      if (error) throw error;

      setModules((prev) =>
        prev.map((m) => (m.id === moduleId ? { ...m, ...updates } : m))
      );
    },
    []
  );

  const deleteModule = useCallback(async (moduleId: string) => {
    const supabase = createClient();

    const { error } = await supabase.from("modules").delete().eq("id", moduleId);

    if (error) throw error;

    setModules((prev) => prev.filter((m) => m.id !== moduleId));
  }, []);

  const reorderModules = useCallback(async (moduleIds: string[]) => {
    const supabase = createClient();

    // Update order_index for each module
    const updates = moduleIds.map((id, index) =>
      supabase.from("modules").update({ order_index: index }).eq("id", id)
    );

    await Promise.all(updates);

    setModules((prev) => {
      const moduleMap = new Map(prev.map((m) => [m.id, m]));
      return moduleIds.map((id) => moduleMap.get(id)!).filter(Boolean);
    });
  }, []);

  const addSticky = useCallback(
    async (moduleId: string, title: string, description: string): Promise<Sticky> => {
      const supabase = createClient();
      const foundModule = modules.find((m) => m.id === moduleId);
      const orderIndex = foundModule?.stickies?.length || 0;

      const { data, error } = await supabase
        .from("stickies")
        .insert({
          module_id: moduleId,
          title,
          description,
          order_index: orderIndex,
        })
        .select()
        .single();

      if (error) throw error;

      const newSticky: Sticky = { ...data, tasks: [] };
      setModules((prev) =>
        prev.map((m) =>
          m.id === moduleId
            ? { ...m, stickies: [...(m.stickies || []), newSticky] }
            : m
        )
      );
      return newSticky;
    },
    [modules]
  );

  const updateSticky = useCallback(
    async (stickyId: string, updates: Partial<Sticky>) => {
      const supabase = createClient();

      const { error } = await supabase
        .from("stickies")
        .update(updates)
        .eq("id", stickyId);

      if (error) throw error;

      setModules((prev) =>
        prev.map((m) => ({
          ...m,
          stickies: m.stickies?.map((s) =>
            s.id === stickyId ? { ...s, ...updates } : s
          ),
        }))
      );
    },
    []
  );

  const deleteSticky = useCallback(async (stickyId: string) => {
    const supabase = createClient();

    const { error } = await supabase.from("stickies").delete().eq("id", stickyId);

    if (error) throw error;

    setModules((prev) =>
      prev.map((m) => ({
        ...m,
        stickies: m.stickies?.filter((s) => s.id !== stickyId),
      }))
    );
  }, []);

  const reorderStickies = useCallback(
    async (moduleId: string, stickyIds: string[]) => {
      const supabase = createClient();

      const updates = stickyIds.map((id, index) =>
        supabase.from("stickies").update({ order_index: index }).eq("id", id)
      );

      await Promise.all(updates);

      setModules((prev) =>
        prev.map((m) => {
          if (m.id !== moduleId) return m;
          const stickyMap = new Map(m.stickies?.map((s) => [s.id, s]));
          return {
            ...m,
            stickies: stickyIds.map((id) => stickyMap.get(id)!).filter(Boolean),
          };
        })
      );
    },
    []
  );

  const addTask = useCallback(
    async (stickyId: string, type: TaskType, title: string): Promise<Task> => {
      const supabase = createClient();

      // Find the sticky to get current task count
      let taskCount = 0;
      modules.forEach((m) => {
        m.stickies?.forEach((s) => {
          if (s.id === stickyId) {
            taskCount = s.tasks?.length || 0;
          }
        });
      });

      const { data, error } = await supabase
        .from("tasks")
        .insert({
          sticky_id: stickyId,
          title,
          type,
          order_index: taskCount,
          config: {},
        })
        .select()
        .single();

      if (error) throw error;

      const newTask: Task = data as Task;
      setModules((prev) =>
        prev.map((m) => ({
          ...m,
          stickies: m.stickies?.map((s) =>
            s.id === stickyId
              ? { ...s, tasks: [...(s.tasks || []), newTask] }
              : s
          ),
        }))
      );
      return newTask;
    },
    [modules]
  );

  const updateTask = useCallback(async (taskId: string, updates: Partial<Task>) => {
    const supabase = createClient();

    const { error } = await supabase.from("tasks").update(updates).eq("id", taskId);

    if (error) throw error;

    setModules((prev) =>
      prev.map((m) => ({
        ...m,
        stickies: m.stickies?.map((s) => ({
          ...s,
          tasks: s.tasks?.map((t) => (t.id === taskId ? { ...t, ...updates } : t)),
        })),
      }))
    );
  }, []);

  const deleteTask = useCallback(async (taskId: string) => {
    const supabase = createClient();

    const { error } = await supabase.from("tasks").delete().eq("id", taskId);

    if (error) throw error;

    setModules((prev) =>
      prev.map((m) => ({
        ...m,
        stickies: m.stickies?.map((s) => ({
          ...s,
          tasks: s.tasks?.filter((t) => t.id !== taskId),
        })),
      }))
    );
  }, []);

  const reorderTasks = useCallback(
    async (stickyId: string, taskIds: string[]) => {
      const supabase = createClient();

      const updates = taskIds.map((id, index) =>
        supabase.from("tasks").update({ order_index: index }).eq("id", id)
      );

      await Promise.all(updates);

      setModules((prev) =>
        prev.map((m) => ({
          ...m,
          stickies: m.stickies?.map((s) => {
            if (s.id !== stickyId) return s;
            const taskMap = new Map(s.tasks?.map((t) => [t.id, t]));
            return {
              ...s,
              tasks: taskIds.map((id) => taskMap.get(id)!).filter(Boolean),
            };
          }),
        }))
      );
    },
    []
  );

  return {
    training,
    modules,
    isLoading,
    error,
    isSaving,
    hasUnsavedChanges,
    updateTraining,
    saveTraining,
    addModule,
    updateModule,
    deleteModule,
    reorderModules,
    addSticky,
    updateSticky,
    deleteSticky,
    reorderStickies,
    addTask,
    updateTask,
    deleteTask,
    reorderTasks,
    refresh: fetchTraining,
  };
}
