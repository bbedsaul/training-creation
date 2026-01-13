"use client";

import { Training, TrainingStatus } from "@/types";
import { cn } from "@/utils/cn";

type TrainingCardProgressProps = {
  training: Training;
};

const statusProgress: Record<TrainingStatus, number> = {
  draft: 20,
  in_review: 60,
  approved: 80,
  published: 100,
  archived: 100,
};

const statusLabels: Record<TrainingStatus, string> = {
  draft: "In progress",
  in_review: "Awaiting review",
  approved: "Ready to publish",
  published: "Live",
  archived: "Archived",
};

export function TrainingCardProgress({ training }: TrainingCardProgressProps) {
  const progress = statusProgress[training.status];
  const label = statusLabels[training.status];

  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-neutral-200">
        <div
          className={cn(
            "h-full rounded-full transition-all",
            training.status === "published" && "bg-green-500",
            training.status === "archived" && "bg-neutral-400",
            training.status === "approved" && "bg-blue-500",
            training.status === "in_review" && "bg-amber-500",
            training.status === "draft" && "bg-primary"
          )}
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-caption text-neutral-500">{label}</span>
    </div>
  );
}
