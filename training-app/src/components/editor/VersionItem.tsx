"use client";

import { Clock, RotateCcw, Eye } from "lucide-react";
import { TrainingVersion } from "@/types";
import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type VersionItemProps = {
  version: TrainingVersion;
  isCurrent?: boolean;
  isRestoring?: boolean;
  onPreview: () => void;
  onRestore: () => void;
  className?: string;
};

export function VersionItem({
  version,
  isCurrent,
  isRestoring,
  onPreview,
  onRestore,
  className,
}: VersionItemProps) {
  const createdAt = new Date(version.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-md border p-4",
        isCurrent ? "border-primary bg-primary/5" : "border-neutral-200",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-full",
            isCurrent ? "bg-primary text-white" : "bg-neutral-100 text-neutral-600"
          )}
        >
          <span className="text-body font-semibold">v{version.version}</span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-body font-medium text-navy-900">
              Version {version.version}
            </p>
            {isCurrent && (
              <span className="rounded-full bg-primary px-2 py-0.5 text-caption text-white">
                Current
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-small text-neutral-500">
            <Clock className="h-3.5 w-3.5" />
            <span>{createdAt}</span>
            {version.creator && (
              <>
                <span className="mx-1">•</span>
                <span>by {version.creator.name}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onPreview}>
          <Eye className="mr-1.5 h-4 w-4" />
          Preview
        </Button>
        {!isCurrent && (
          <Button variant="secondary" size="sm" onClick={onRestore} isLoading={isRestoring}>
            <RotateCcw className="mr-1.5 h-4 w-4" />
            Restore
          </Button>
        )}
      </div>
    </div>
  );
}
