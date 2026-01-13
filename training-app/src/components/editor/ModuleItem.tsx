"use client";

import { useState } from "react";
import { Module, Sticky, Task } from "@/types";
import { ModuleHeader } from "./ModuleHeader";
import { StickyItem } from "./StickyItem";
import { cn } from "@/utils/cn";

type ModuleItemProps = {
  module: Module;
  index: number;
  onAddSticky: (moduleId: string) => void;
  onAddTask: (stickyId: string) => void;
  onEditTask: (task: Task) => void;
  onTaskOptions: (task: Task) => void;
  onStickyOptions: (sticky: Sticky) => void;
  onModuleOptions: (module: Module) => void;
  selectedTaskId?: string;
  dragHandleProps?: Record<string, unknown>;
  className?: string;
};

export function ModuleItem({
  module,
  index,
  onAddSticky,
  onAddTask,
  onEditTask,
  onTaskOptions,
  onStickyOptions,
  onModuleOptions,
  selectedTaskId,
  dragHandleProps,
  className,
}: ModuleItemProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const stickies = module.stickies || [];

  return (
    <div className={cn("", className)}>
      <ModuleHeader
        module={module}
        index={index}
        isExpanded={isExpanded}
        onToggle={() => setIsExpanded(!isExpanded)}
        onAddSticky={() => onAddSticky(module.id)}
        onOptionsClick={() => onModuleOptions(module)}
        dragHandleProps={dragHandleProps}
      />

      {isExpanded && (
        <div className="mt-2 space-y-2 pl-4">
          {stickies.map((sticky) => (
            <StickyItem
              key={sticky.id}
              sticky={sticky}
              onAddTask={onAddTask}
              onEditTask={onEditTask}
              onTaskOptions={onTaskOptions}
              onStickyOptions={onStickyOptions}
              selectedTaskId={selectedTaskId}
            />
          ))}

          {stickies.length === 0 && (
            <button
              onClick={() => onAddSticky(module.id)}
              className="flex w-full items-center justify-center gap-2 rounded-md border-2 border-dashed border-neutral-200 p-4 text-small text-neutral-400 transition-colors hover:border-primary hover:text-primary"
            >
              Add a sticky to this module
            </button>
          )}
        </div>
      )}
    </div>
  );
}
