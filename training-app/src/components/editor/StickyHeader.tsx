"use client";

import { ChevronDown, ChevronRight, MoreVertical, Plus, GripVertical } from "lucide-react";
import { Sticky } from "@/types";
import { cn } from "@/utils/cn";

type StickyHeaderProps = {
  sticky: Sticky;
  isExpanded: boolean;
  onToggle: () => void;
  onAddTask: () => void;
  onOptionsClick: () => void;
  dragHandleProps?: Record<string, unknown>;
  className?: string;
};

export function StickyHeader({
  sticky,
  isExpanded,
  onToggle,
  onAddTask,
  onOptionsClick,
  dragHandleProps,
  className,
}: StickyHeaderProps) {
  const taskCount = sticky.tasks?.length ?? 0;

  return (
    <div
      className={cn(
        "group flex items-center gap-2 rounded-md p-2 hover:bg-neutral-50",
        className
      )}
    >
      {/* Drag handle */}
      <button
        {...dragHandleProps}
        className="flex-shrink-0 cursor-grab p-1 text-neutral-300 hover:text-neutral-500 active:cursor-grabbing"
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-4 w-4" />
      </button>

      {/* Expand/collapse toggle */}
      <button
        onClick={onToggle}
        className="flex-shrink-0 rounded p-1 text-neutral-400 hover:bg-neutral-100"
        aria-label={isExpanded ? "Collapse" : "Expand"}
      >
        {isExpanded ? (
          <ChevronDown className="h-4 w-4" />
        ) : (
          <ChevronRight className="h-4 w-4" />
        )}
      </button>

      {/* Sticky title */}
      <button
        onClick={onToggle}
        className="flex-1 text-left truncate text-small font-medium text-navy-900"
      >
        {sticky.title}
      </button>

      {/* Task count */}
      <span className="flex-shrink-0 rounded-full bg-neutral-100 px-2 py-0.5 text-caption text-neutral-500">
        {taskCount}
      </span>

      {/* Add task button */}
      <button
        onClick={onAddTask}
        className="flex-shrink-0 rounded p-1 text-neutral-400 opacity-0 hover:bg-primary/10 hover:text-primary group-hover:opacity-100"
        aria-label="Add task"
      >
        <Plus className="h-4 w-4" />
      </button>

      {/* Options button */}
      <button
        onClick={onOptionsClick}
        className="flex-shrink-0 rounded p-1 text-neutral-400 opacity-0 hover:bg-neutral-100 hover:text-neutral-600 group-hover:opacity-100"
        aria-label="Sticky options"
      >
        <MoreVertical className="h-4 w-4" />
      </button>
    </div>
  );
}
