"use client";

import { BookOpen, Calendar } from "lucide-react";
import { Training } from "@/types";

type TrainingCardMetaProps = {
  training: Training;
};

export function TrainingCardMeta({ training }: TrainingCardMetaProps) {
  const moduleCount = training.modules?.length ?? 0;
  const updatedAt = training.updated_at
    ? new Date(training.updated_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="flex items-center gap-4 text-small text-neutral-500">
      <span className="flex items-center gap-1">
        <BookOpen className="h-3.5 w-3.5" />
        {moduleCount} {moduleCount === 1 ? "module" : "modules"}
      </span>
      {updatedAt && (
        <span className="flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          {updatedAt}
        </span>
      )}
    </div>
  );
}
