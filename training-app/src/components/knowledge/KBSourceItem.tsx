"use client";

import { Trash2, Eye, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui";
import { SourceTypeIcon, SourceType } from "./SourceTypeIcon";
import { cn } from "@/utils/cn";

export type KnowledgeSource = {
  id: string;
  name: string;
  type: SourceType;
  status: "ready" | "processing" | "error";
  size?: number;
  created_at: string;
  error_message?: string;
};

type KBSourceItemProps = {
  source: KnowledgeSource;
  onView: () => void;
  onDelete: () => void;
  onRetry?: () => void;
  className?: string;
};

export function KBSourceItem({
  source,
  onView,
  onDelete,
  onRetry,
  className,
}: KBSourceItemProps) {
  const createdAt = new Date(source.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const formatSize = (bytes?: number) => {
    if (!bytes) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-300",
        source.status === "error" && "border-red-200 bg-red-50",
        className
      )}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <SourceTypeIcon type={source.type} />
        <div className="flex-1 min-w-0">
          <p className="text-body font-medium text-navy-900 truncate">{source.name}</p>
          <div className="flex items-center gap-2 text-small text-neutral-500">
            <span>{createdAt}</span>
            {source.size && (
              <>
                <span>•</span>
                <span>{formatSize(source.size)}</span>
              </>
            )}
            {source.status === "processing" && (
              <>
                <span>•</span>
                <span className="text-amber-600">Processing...</span>
              </>
            )}
            {source.status === "error" && (
              <>
                <span>•</span>
                <span className="text-red-600">
                  {source.error_message || "Error processing"}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onView}>
          <Eye className="h-4 w-4" />
        </Button>
        {source.status === "error" && onRetry && (
          <Button variant="ghost" size="sm" onClick={onRetry}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
