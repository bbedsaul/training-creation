"use client";

import { Check, X, FileText, Link, File } from "lucide-react";
import { cn } from "@/utils/cn";

export type KnowledgeSource = {
  id: string;
  name: string;
  type: "document" | "url" | "text";
  status: "ready" | "processing" | "error";
};

type SourceChipProps = {
  source: KnowledgeSource;
  isSelected?: boolean;
  onSelect?: () => void;
  onRemove?: () => void;
  selectable?: boolean;
  className?: string;
};

export function SourceChip({
  source,
  isSelected,
  onSelect,
  onRemove,
  selectable = true,
  className,
}: SourceChipProps) {
  const SourceIcon = source.type === "document" ? FileText : source.type === "url" ? Link : File;

  return (
    <button
      type="button"
      onClick={selectable ? onSelect : undefined}
      disabled={!selectable || source.status !== "ready"}
      className={cn(
        "group relative flex items-center gap-2 rounded-lg border px-3 py-2 text-left transition-all",
        selectable && source.status === "ready" && "cursor-pointer hover:border-primary",
        isSelected
          ? "border-primary bg-primary/5"
          : "border-neutral-200 bg-white",
        source.status !== "ready" && "cursor-not-allowed opacity-60",
        className
      )}
    >
      <SourceIcon className={cn(
        "h-4 w-4 shrink-0",
        isSelected ? "text-primary" : "text-neutral-500"
      )} />
      <span className={cn(
        "text-small font-medium truncate max-w-[150px]",
        isSelected ? "text-primary" : "text-navy-900"
      )}>
        {source.name}
      </span>
      {isSelected && (
        <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary">
          <Check className="h-2.5 w-2.5 text-white" />
        </div>
      )}
      {source.status === "processing" && (
        <span className="text-caption text-amber-600">Processing...</span>
      )}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-auto rounded-full p-0.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </button>
  );
}
