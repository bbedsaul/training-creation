"use client";

import { useState, useCallback, useMemo } from "react";
import { Training, TrainingStatus } from "@/types";
import { useTrainings, useTrainingsFilter, useModal, useToast } from "@/hooks";
import { Container } from "@/components/layout";
import { EmptyState, Spinner } from "@/components/ui";
import {
  TrainingsHeader,
  FilterChips,
  TrainingListCard,
  TrainingOptionsSheet,
  DeleteConfirmModal,
  CloneTrainingModal,
  BulkActionsBar,
} from "@/components/trainings";
import { FileText } from "lucide-react";

export default function TrainingsPage() {
  const { filters, setStatus, setSearch } = useTrainingsFilter();
  const { trainings, isLoading, deleteTraining, cloneTraining } = useTrainings({
    status: filters.status,
    search: filters.search,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
  });

  const optionsSheet = useModal();
  const deleteModal = useModal();
  const cloneModal = useModal();
  const toast = useToast();

  const [selectedTraining, setSelectedTraining] = useState<Training | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Count trainings by status
  const statusCounts = useMemo(() => {
    return {
      all: trainings.length,
      draft: trainings.filter((t) => t.status === "draft").length,
      in_review: trainings.filter((t) => t.status === "in_review").length,
      published: trainings.filter((t) => t.status === "published").length,
    };
  }, [trainings]);

  const filterOptions = [
    { value: "all" as const, label: "All", count: statusCounts.all },
    { value: "draft" as TrainingStatus, label: "Drafts", count: statusCounts.draft },
    { value: "in_review" as TrainingStatus, label: "In Review", count: statusCounts.in_review },
    { value: "published" as TrainingStatus, label: "Published", count: statusCounts.published },
  ];

  const handleOptionsClick = useCallback(
    (training: Training) => {
      setSelectedTraining(training);
      optionsSheet.open();
    },
    [optionsSheet]
  );

  const handleDeleteClick = useCallback(
    (training: Training) => {
      setSelectedTraining(training);
      deleteModal.open();
    },
    [deleteModal]
  );

  const handleCloneClick = useCallback(
    (training: Training) => {
      setSelectedTraining(training);
      cloneModal.open();
    },
    [cloneModal]
  );

  const handleDelete = useCallback(
    async (training: Training) => {
      try {
        await deleteTraining(training.id);
        toast.success({ title: "Training deleted" });
      } catch {
        toast.error({ title: "Failed to delete training" });
      }
    },
    [deleteTraining, toast]
  );

  const handleClone = useCallback(
    async (training: Training) => {
      try {
        await cloneTraining(training.id);
        toast.success({ title: "Training duplicated" });
      } catch {
        toast.error({ title: "Failed to duplicate training" });
      }
    },
    [cloneTraining, toast]
  );

  const handleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedIds(new Set());
  }, []);

  const handleBulkDelete = useCallback(async () => {
    try {
      await Promise.all(Array.from(selectedIds).map((id) => deleteTraining(id)));
      toast.success({ title: `${selectedIds.size} trainings deleted` });
      handleClearSelection();
    } catch {
      toast.error({ title: "Failed to delete some trainings" });
    }
  }, [selectedIds, deleteTraining, toast, handleClearSelection]);

  const handleBulkArchive = useCallback(async () => {
    // TODO: Implement bulk archive
    toast.info({ title: "Archive feature coming soon" });
  }, [toast]);

  const handleBulkDuplicate = useCallback(async () => {
    try {
      await Promise.all(Array.from(selectedIds).map((id) => cloneTraining(id)));
      toast.success({ title: `${selectedIds.size} trainings duplicated` });
      handleClearSelection();
    } catch {
      toast.error({ title: "Failed to duplicate some trainings" });
    }
  }, [selectedIds, cloneTraining, toast, handleClearSelection]);

  const filteredTrainings = useMemo(() => {
    return trainings.filter((training) => {
      if (filters.status !== "all" && training.status !== filters.status) {
        return false;
      }
      if (filters.search && !training.title.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [trainings, filters]);

  return (
    <Container className="py-6">
      <TrainingsHeader
        searchValue={filters.search}
        onSearchChange={setSearch}
        className="mb-6"
      />

      <FilterChips
        options={filterOptions}
        value={filters.status}
        onChange={setStatus}
        className="mb-6"
      />

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : filteredTrainings.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={filters.search ? "No trainings found" : "No trainings yet"}
          description={
            filters.search
              ? "Try adjusting your search or filters"
              : "Create your first training to get started."
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredTrainings.map((training) => (
            <TrainingListCard
              key={training.id}
              training={training}
              onOptionsClick={handleOptionsClick}
              isSelected={selectedIds.has(training.id)}
              onSelect={handleSelect}
            />
          ))}
        </div>
      )}

      <TrainingOptionsSheet
        training={selectedTraining}
        isOpen={optionsSheet.isOpen}
        onClose={optionsSheet.close}
        onDelete={handleDeleteClick}
        onClone={handleCloneClick}
      />

      <DeleteConfirmModal
        training={selectedTraining}
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.close}
        onConfirm={handleDelete}
      />

      <CloneTrainingModal
        training={selectedTraining}
        isOpen={cloneModal.isOpen}
        onClose={cloneModal.close}
        onConfirm={handleClone}
      />

      <BulkActionsBar
        selectedCount={selectedIds.size}
        onClear={handleClearSelection}
        onDelete={handleBulkDelete}
        onArchive={handleBulkArchive}
        onDuplicate={handleBulkDuplicate}
      />
    </Container>
  );
}
