"use client";

import { ChevronDown, ChevronRight, MoreVertical, Plus, GripVertical } from "lucide-react";
import { Module } from "@/types";
import { cn } from "@/utils/cn";

type ModuleHeaderProps = {
  module: Module;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  onAddSticky: () => void;
  onOptionsClick: () => void;
  dragHandleProps?: Record<string, unknown>;
  className?: string;
};

export function ModuleHeader({
  module,
  index,
  isExpanded,
  onToggle,
  onAddSticky,
  onOptionsClick,
  dragHandleProps,
  className,
}: ModuleHeaderProps) {
  const stickyCount = module.stickies?.length ?? 0;

  return (
    <div
      className={cn(
        "group flex items-center gap-2 rounded-md bg-neutral-50 p-3 hover:bg-neutral-100",
        className
      )}
    >
      {/* Drag handle */}
      <button
        {...dragHandleProps}
        className="flex-shrink-0 cursor-grab p-1 text-neutral-400 hover:text-neutral-600 active:cursor-grabbing"
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-4 w-4" />
      </button>

      {/* Expand/collapse toggle */}
      <button
        onClick={onToggle}
        className="flex-shrink-0 rounded p-1 text-neutral-500 hover:bg-neutral-200"
        aria-label={isExpanded ? "Collapse" : "Expand"}
      >
        {isExpanded ? (
          <ChevronDown className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </button>

      {/* Module number */}
      <span className="flex-shrink-0 rounded bg-primary/10 px-2 py-0.5 text-caption font-semibold text-primary">
        {index + 1}
      </span>

      {/* Module title */}
      <button
        onClick={onToggle}
        className="flex-1 text-left truncate text-body font-medium text-navy-900"
      >
        {module.title}
      </button>

      {/* Sticky count */}
      <span className="flex-shrink-0 rounded-full bg-neutral-200 px-2 py-0.5 text-caption text-neutral-600">
        {stickyCount} {stickyCount === 1 ? "sticky" : "stickies"}
      </span>

      {/* Add sticky button */}
      <button
        onClick={onAddSticky}
        className="flex-shrink-0 rounded p-1 text-neutral-400 opacity-0 hover:bg-primary/10 hover:text-primary group-hover:opacity-100"
        aria-label="Add sticky"
      >
        <Plus className="h-4 w-4" />
      </button>

      {/* Options button */}
      <button
        onClick={onOptionsClick}
        className="flex-shrink-0 rounded p-1 text-neutral-400 opacity-0 hover:bg-neutral-200 hover:text-neutral-600 group-hover:opacity-100"
        aria-label="Module options"
      >
        <MoreVertical className="h-4 w-4" />
      </button>
    </div>
  );
}
