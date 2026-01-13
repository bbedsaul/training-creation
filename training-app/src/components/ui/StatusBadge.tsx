"use client";

import { cn } from "@/utils/cn";
import type { TrainingStatus } from "@/types";

type StatusBadgeProps = {
  status: TrainingStatus;
  size?: "sm" | "md";
  className?: string;
};

const statusConfig: Record<
  TrainingStatus,
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "bg-status-draft/10 text-status-draft",
  },
  in_review: {
    label: "In Review",
    className: "bg-status-review/10 text-status-review",
  },
  approved: {
    label: "Approved",
    className: "bg-status-approved/10 text-status-approved",
  },
  published: {
    label: "Published",
    className: "bg-status-published/10 text-status-published",
  },
  archived: {
    label: "Archived",
    className: "bg-status-archived/10 text-status-archived",
  },
};

export function StatusBadge({
  status,
  size = "md",
  className,
}: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-caption" : "px-2.5 py-1 text-small",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
