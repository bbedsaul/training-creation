"use client";

import { useState, useEffect, useCallback } from "react";
import { Training, TrainingStatus } from "@/types";
import { createClient } from "@/lib/supabase/client";

type UseTrainingsOptions = {
  status?: TrainingStatus | "all";
  search?: string;
  sortBy?: "updated_at" | "created_at" | "title";
  sortOrder?: "asc" | "desc";
  limit?: number;
};

type UseTrainingsReturn = {
  trainings: Training[];
  isLoading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
  deleteTraining: (id: string) => Promise<void>;
  cloneTraining: (id: string) => Promise<Training | null>;
};

export function useTrainings(options: UseTrainingsOptions = {}): UseTrainingsReturn {
  const {
    status = "all",
    search = "",
    sortBy = "updated_at",
    sortOrder = "desc",
    limit,
  } = options;

  const [trainings, setTrainings] = useState<Training[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchTrainings = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();

      let query = supabase
        .from("trainings")
        .select("*, modules(id)");

      // Apply status filter
      if (status !== "all") {
        query = query.eq("status", status);
      }

      // Apply search filter
      if (search) {
        query = query.ilike("title", `%${search}%`);
      }

      // Apply sorting
      query = query.order(sortBy, { ascending: sortOrder === "asc" });

      // Apply limit
      if (limit) {
        query = query.limit(limit);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      // Transform data to include module count
      const transformedData = (data || []).map((training) => ({
        ...training,
        modules: training.modules || [],
      })) as Training[];

      setTrainings(transformedData);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to fetch trainings"));
    } finally {
      setIsLoading(false);
    }
  }, [status, search, sortBy, sortOrder, limit]);

  useEffect(() => {
    fetchTrainings();
  }, [fetchTrainings]);

  const deleteTraining = useCallback(async (id: string) => {
    try {
      const supabase = createClient();
      const { error: deleteError } = await supabase
        .from("trainings")
        .delete()
        .eq("id", id);

      if (deleteError) throw deleteError;

      setTrainings((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      throw err instanceof Error ? err : new Error("Failed to delete training");
    }
  }, []);

  const cloneTraining = useCallback(async (id: string): Promise<Training | null> => {
    try {
      const supabase = createClient();

      // Get the training to clone
      const { data: original, error: fetchError } = await supabase
        .from("trainings")
        .select("*")
        .eq("id", id)
        .single();

      if (fetchError || !original) throw fetchError || new Error("Training not found");

      // Create a clone
      const { data: cloned, error: cloneError } = await supabase
        .from("trainings")
        .insert({
          title: `${original.title} (Copy)`,
          description: original.description,
          status: "draft" as TrainingStatus,
          version: 1,
          author_id: original.author_id,
        })
        .select()
        .single();

      if (cloneError) throw cloneError;

      // Refresh trainings list
      await fetchTrainings();

      return cloned as Training;
    } catch (err) {
      throw err instanceof Error ? err : new Error("Failed to clone training");
    }
  }, [fetchTrainings]);

  return {
    trainings,
    isLoading,
    error,
    refresh: fetchTrainings,
    deleteTraining,
    cloneTraining,
  };
}
