"use client";

import Link from "next/link";
import { MoreVertical, BookOpen } from "lucide-react";
import { Training } from "@/types";
import { StatusBadge } from "@/components/ui";
import { cn } from "@/utils/cn";

type TrainingCardProps = {
  training: Training;
  className?: string;
};

export function TrainingCard({ training, className }: TrainingCardProps) {
  const moduleCount = training.modules?.length ?? 0;
  const updatedAt = training.updated_at
    ? new Date(training.updated_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <Link
      href={`/trainings/${training.id}`}
      className={cn(
        "block rounded-md bg-white p-4 shadow-subtle transition-shadow hover:shadow-card",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-body font-medium text-navy-900">
              {training.title}
            </h3>
          </div>
          <div className="mt-1 flex items-center gap-3 text-small text-neutral-500">
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" />
              {moduleCount} {moduleCount === 1 ? "module" : "modules"}
            </span>
            {updatedAt && (
              <>
                <span className="text-neutral-300">•</span>
                <span>Updated {updatedAt}</span>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={training.status} />
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              // Handle more options
            }}
            className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
            aria-label="More options"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}
