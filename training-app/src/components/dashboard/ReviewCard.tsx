"use client";

import Link from "next/link";
import { Clock, User } from "lucide-react";
import { Training } from "@/types";
import { cn } from "@/utils/cn";

type ReviewCardProps = {
  training: Training;
  className?: string;
};

export function ReviewCard({ training, className }: ReviewCardProps) {
  const submittedAt = training.updated_at
    ? new Date(training.updated_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <Link
      href={`/trainings/${training.id}`}
      className={cn(
        "block rounded-md border-l-4 border-amber-400 bg-white p-4 shadow-subtle transition-shadow hover:shadow-card",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="truncate text-body font-medium text-navy-900">
            {training.title}
          </h3>
          <div className="mt-1 flex items-center gap-3 text-small text-neutral-500">
            {training.author?.name && (
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                Submitted by {training.author.name}
              </span>
            )}
            {submittedAt && (
              <>
                <span className="text-neutral-300">•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {submittedAt}
                </span>
              </>
            )}
          </div>
        </div>
        <span className="flex-shrink-0 rounded-sm bg-amber-100 px-2 py-1 text-small font-medium text-amber-700">
          Review
        </span>
      </div>
    </Link>
  );
}
