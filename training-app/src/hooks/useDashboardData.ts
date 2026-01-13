"use client";

import { useState, useEffect, useCallback } from "react";
import { Training } from "@/types";
import { createClient } from "@/lib/supabase/client";

type DashboardStats = {
  totalTrainings: number;
  publishedCount: number;
  inReviewCount: number;
  draftCount: number;
};

type DashboardData = {
  stats: DashboardStats;
  recentTrainings: Training[];
  pendingReviews: Training[];
  isLoading: boolean;
  error: Error | null;
  refresh: () => Promise<void>;
};

const defaultStats: DashboardStats = {
  totalTrainings: 0,
  publishedCount: 0,
  inReviewCount: 0,
  draftCount: 0,
};

export function useDashboardData(): DashboardData {
  const [stats, setStats] = useState<DashboardStats>(defaultStats);
  const [recentTrainings, setRecentTrainings] = useState<Training[]>([]);
  const [pendingReviews, setPendingReviews] = useState<Training[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const supabase = createClient();

      // Fetch all trainings for current user
      const { data: trainings, error: trainingsError } = await supabase
        .from("trainings")
        .select("*")
        .order("updated_at", { ascending: false });

      if (trainingsError) throw trainingsError;

      const allTrainings = (trainings as Training[]) || [];

      // Calculate stats
      const calculatedStats: DashboardStats = {
        totalTrainings: allTrainings.length,
        publishedCount: allTrainings.filter((t) => t.status === "published").length,
        inReviewCount: allTrainings.filter((t) => t.status === "in_review").length,
        draftCount: allTrainings.filter((t) => t.status === "draft").length,
      };

      // Get recent trainings (limit 5)
      const recent = allTrainings.slice(0, 5);

      // Get pending reviews (trainings in review status)
      const pending = allTrainings
        .filter((t) => t.status === "in_review")
        .slice(0, 5);

      setStats(calculatedStats);
      setRecentTrainings(recent);
      setPendingReviews(pending);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to fetch dashboard data"));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    stats,
    recentTrainings,
    pendingReviews,
    isLoading,
    error,
    refresh: fetchData,
  };
}
