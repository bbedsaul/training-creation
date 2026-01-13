"use client";

import { Module, Sticky, Task } from "@/types";
import { ModuleTreeHeader } from "./ModuleTreeHeader";
import { ModuleItem } from "./ModuleItem";
import { EmptyState } from "@/components/ui";
import { FolderOpen } from "lucide-react";
import { cn } from "@/utils/cn";

type ModuleTreeProps = {
  modules: Module[];
  onAddModule: () => void;
  onAddSticky: (moduleId: string) => void;
  onAddTask: (stickyId: string) => void;
  onEditTask: (task: Task) => void;
  onTaskOptions: (task: Task) => void;
  onStickyOptions: (sticky: Sticky) => void;
  onModuleOptions: (module: Module) => void;
  selectedTaskId?: string;
  className?: string;
};

export function ModuleTree({
  modules,
  onAddModule,
  onAddSticky,
  onAddTask,
  onEditTask,
  onTaskOptions,
  onStickyOptions,
  onModuleOptions,
  selectedTaskId,
  className,
}: ModuleTreeProps) {
  return (
    <div className={cn("", className)}>
      <ModuleTreeHeader
        moduleCount={modules.length}
        onAddModule={onAddModule}
      />

      {modules.length === 0 ? (
        <EmptyState
          icon={FolderOpen}
          title="No modules yet"
          description="Add a module to start organizing your training content."
        />
      ) : (
        <div className="space-y-3">
          {modules.map((module, index) => (
            <ModuleItem
              key={module.id}
              module={module}
              index={index}
              onAddSticky={onAddSticky}
              onAddTask={onAddTask}
              onEditTask={onEditTask}
              onTaskOptions={onTaskOptions}
              onStickyOptions={onStickyOptions}
              onModuleOptions={onModuleOptions}
              selectedTaskId={selectedTaskId}
            />
          ))}
        </div>
      )}
    </div>
  );
}
