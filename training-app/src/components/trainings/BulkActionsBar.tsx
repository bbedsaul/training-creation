"use client";

import { X, Trash2, Archive, Copy } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type BulkActionsBarProps = {
  selectedCount: number;
  onClear: () => void;
  onDelete: () => void;
  onArchive: () => void;
  onDuplicate: () => void;
  className?: string;
};

export function BulkActionsBar({
  selectedCount,
  onClear,
  onDelete,
  onArchive,
  onDuplicate,
  className,
}: BulkActionsBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div
      className={cn(
        "fixed bottom-20 left-1/2 z-50 -translate-x-1/2 transform",
        "flex items-center gap-3 rounded-full bg-navy-900 px-4 py-2 shadow-elevated",
        "md:bottom-6",
        className
      )}
    >
      <button
        onClick={onClear}
        className="flex items-center gap-1.5 text-small text-white/70 hover:text-white"
        aria-label="Clear selection"
      >
        <X className="h-4 w-4" />
        <span>{selectedCount} selected</span>
      </button>

      <div className="h-4 w-px bg-white/20" />

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onDuplicate}
          className="text-white hover:bg-white/10"
        >
          <Copy className="mr-1.5 h-4 w-4" />
          Duplicate
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onArchive}
          className="text-white hover:bg-white/10"
        >
          <Archive className="mr-1.5 h-4 w-4" />
          Archive
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="text-red-400 hover:bg-white/10 hover:text-red-300"
        >
          <Trash2 className="mr-1.5 h-4 w-4" />
          Delete
        </Button>
      </div>
    </div>
  );
}
