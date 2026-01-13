"use client";

import { Check } from "lucide-react";
import { cn } from "@/utils/cn";

type Module = {
  id: string;
  title: string;
  completed: boolean;
};

type PreviewProgressProps = {
  modules: Module[];
  currentModuleId: string;
  onModuleSelect: (moduleId: string) => void;
};

export function PreviewProgress({
  modules,
  currentModuleId,
  onModuleSelect,
}: PreviewProgressProps) {
  const completedCount = modules.filter((m) => m.completed).length;
  const progress = modules.length > 0 ? (completedCount / modules.length) * 100 : 0;

  return (
    <div className="w-64 flex-shrink-0 border-r border-neutral-100 bg-neutral-50">
      <div className="p-4 border-b border-neutral-100">
        <div className="flex items-center justify-between text-small">
          <span className="font-medium text-navy-900">Progress</span>
          <span className="text-neutral-500">{Math.round(progress)}%</span>
        </div>
        <div className="mt-2 h-2 rounded-full bg-neutral-200">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-1 text-xs text-neutral-400">
          {completedCount} of {modules.length} modules completed
        </p>
      </div>

      <div className="p-2">
        <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Modules
        </p>
        <nav className="mt-1 space-y-0.5">
          {modules.map((module, index) => {
            const isCurrent = module.id === currentModuleId;

            return (
              <button
                key={module.id}
                onClick={() => onModuleSelect(module.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors",
                  isCurrent
                    ? "bg-primary/10 text-primary"
                    : "text-neutral-600 hover:bg-neutral-100"
                )}
              >
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center">
                  {module.completed ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <span className={cn(
                      "h-2.5 w-2.5 rounded-full border-2",
                      isCurrent ? "border-primary bg-primary" : "border-neutral-300"
                    )} />
                  )}
                </span>
                <span className="text-small line-clamp-1">
                  {index + 1}. {module.title}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
