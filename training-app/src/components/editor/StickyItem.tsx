"use client";

import { useState } from "react";
import { Sticky, Task } from "@/types";
import { StickyHeader } from "./StickyHeader";
import { TaskItem } from "./TaskItem";
import { cn } from "@/utils/cn";

type StickyItemProps = {
  sticky: Sticky;
  onAddTask: (stickyId: string) => void;
  onEditTask: (task: Task) => void;
  onTaskOptions: (task: Task) => void;
  onStickyOptions: (sticky: Sticky) => void;
  selectedTaskId?: string;
  dragHandleProps?: Record<string, unknown>;
  className?: string;
};

export function StickyItem({
  sticky,
  onAddTask,
  onEditTask,
  onTaskOptions,
  onStickyOptions,
  selectedTaskId,
  dragHandleProps,
  className,
}: StickyItemProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const tasks = sticky.tasks || [];

  return (
    <div className={cn("", className)}>
      <StickyHeader
        sticky={sticky}
        isExpanded={isExpanded}
        onToggle={() => setIsExpanded(!isExpanded)}
        onAddTask={() => onAddTask(sticky.id)}
        onOptionsClick={() => onStickyOptions(sticky)}
        dragHandleProps={dragHandleProps}
      />

      {isExpanded && tasks.length > 0 && (
        <div className="ml-6 space-y-1 border-l border-neutral-200 pl-4">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onClick={() => onEditTask(task)}
              onOptionsClick={() => onTaskOptions(task)}
              isSelected={task.id === selectedTaskId}
            />
          ))}
        </div>
      )}

      {isExpanded && tasks.length === 0 && (
        <div className="ml-6 border-l border-neutral-200 pl-4">
          <button
            onClick={() => onAddTask(sticky.id)}
            className="flex w-full items-center justify-center gap-2 rounded-md border-2 border-dashed border-neutral-200 p-3 text-small text-neutral-400 transition-colors hover:border-primary hover:text-primary"
          >
            Add a task
          </button>
        </div>
      )}
    </div>
  );
}
