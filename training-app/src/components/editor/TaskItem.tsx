"use client";

import { MoreVertical, GripVertical } from "lucide-react";
import { Task } from "@/types";
import { TaskIcon } from "./TaskIcon";
import { TaskStatusIndicator } from "./TaskStatusIndicator";
import { cn } from "@/utils/cn";

type TaskItemProps = {
  task: Task;
  onClick?: () => void;
  onOptionsClick?: () => void;
  isSelected?: boolean;
  isDragging?: boolean;
  dragHandleProps?: Record<string, unknown>;
  className?: string;
};

export function TaskItem({
  task,
  onClick,
  onOptionsClick,
  isSelected,
  isDragging,
  dragHandleProps,
  className,
}: TaskItemProps) {
  const isComplete = Boolean(task.config?.url || task.config?.content);

  const handleOptionsClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOptionsClick?.();
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "group flex items-center gap-2 rounded-md p-2 transition-colors cursor-pointer",
        isSelected
          ? "bg-primary/10 border border-primary"
          : "hover:bg-neutral-50 border border-transparent",
        isDragging && "opacity-50",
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

      {/* Status indicator */}
      <TaskStatusIndicator isComplete={isComplete} />

      {/* Task icon */}
      <TaskIcon type={task.type} size="sm" />

      {/* Task title */}
      <span className="flex-1 truncate text-small text-navy-900">
        {task.title}
      </span>

      {/* Options button */}
      <button
        onClick={handleOptionsClick}
        className="flex-shrink-0 rounded p-1 text-neutral-400 opacity-0 hover:bg-neutral-100 hover:text-neutral-600 group-hover:opacity-100"
        aria-label="Task options"
      >
        <MoreVertical className="h-4 w-4" />
      </button>
    </div>
  );
}
