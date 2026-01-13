"use client";

import Link from "next/link";
import { MoreVertical } from "lucide-react";
import { Training } from "@/types";
import { StatusBadge } from "@/components/ui";
import { cn } from "@/utils/cn";
import { TrainingCardMeta } from "./TrainingCardMeta";
import { TrainingCardProgress } from "./TrainingCardProgress";
import { CollaboratorAvatars } from "./CollaboratorAvatars";

type TrainingListCardProps = {
  training: Training;
  onOptionsClick?: (training: Training) => void;
  isSelected?: boolean;
  onSelect?: (id: string) => void;
  className?: string;
};

export function TrainingListCard({
  training,
  onOptionsClick,
  isSelected,
  onSelect,
  className,
}: TrainingListCardProps) {
  const handleOptionsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onOptionsClick?.(training);
  };

  const handleSelect = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSelect?.(training.id);
  };

  return (
    <Link
      href={`/trainings/${training.id}`}
      className={cn(
        "block rounded-md bg-white p-4 shadow-subtle transition-all hover:shadow-card",
        isSelected && "ring-2 ring-primary",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          {onSelect && (
            <button
              onClick={handleSelect}
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded border-2 transition-colors",
                isSelected
                  ? "border-primary bg-primary text-white"
                  : "border-neutral-300 bg-white hover:border-neutral-400"
              )}
              aria-label={isSelected ? "Deselect training" : "Select training"}
            >
              {isSelected && (
                <svg
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="truncate text-body font-medium text-navy-900">
              {training.title}
            </h3>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={training.status} />
          <button
            onClick={handleOptionsClick}
            className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
            aria-label="More options"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Description */}
      {training.description && (
        <p className="mb-3 line-clamp-2 text-small text-neutral-500">
          {training.description}
        </p>
      )}

      {/* Meta */}
      <TrainingCardMeta training={training} />

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3">
        <TrainingCardProgress training={training} />
        <CollaboratorAvatars collaborators={training.collaborators} />
      </div>
    </Link>
  );
}
