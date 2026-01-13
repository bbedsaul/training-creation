"use client";

import { useState, useCallback, useMemo } from "react";
import { TrainingStatus } from "@/types";

type SortOption = "updated_at" | "created_at" | "title";
type SortOrder = "asc" | "desc";

type TrainingsFilter = {
  status: TrainingStatus | "all";
  search: string;
  sortBy: SortOption;
  sortOrder: SortOrder;
};

type UseTrainingsFilterReturn = {
  filters: TrainingsFilter;
  setStatus: (status: TrainingStatus | "all") => void;
  setSearch: (search: string) => void;
  setSortBy: (sortBy: SortOption) => void;
  toggleSortOrder: () => void;
  resetFilters: () => void;
  queryParams: URLSearchParams;
};

const defaultFilters: TrainingsFilter = {
  status: "all",
  search: "",
  sortBy: "updated_at",
  sortOrder: "desc",
};

export function useTrainingsFilter(
  initialFilters?: Partial<TrainingsFilter>
): UseTrainingsFilterReturn {
  const [filters, setFilters] = useState<TrainingsFilter>({
    ...defaultFilters,
    ...initialFilters,
  });

  const setStatus = useCallback((status: TrainingStatus | "all") => {
    setFilters((prev) => ({ ...prev, status }));
  }, []);

  const setSearch = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  }, []);

  const setSortBy = useCallback((sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  }, []);

  const toggleSortOrder = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      sortOrder: prev.sortOrder === "asc" ? "desc" : "asc",
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  const queryParams = useMemo(() => {
    const params = new URLSearchParams();
    if (filters.status !== "all") {
      params.set("status", filters.status);
    }
    if (filters.search) {
      params.set("search", filters.search);
    }
    params.set("sortBy", filters.sortBy);
    params.set("sortOrder", filters.sortOrder);
    return params;
  }, [filters]);

  return {
    filters,
    setStatus,
    setSearch,
    setSortBy,
    toggleSortOrder,
    resetFilters,
    queryParams,
  };
}
