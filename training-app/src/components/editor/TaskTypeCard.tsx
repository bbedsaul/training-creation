"use client";

import { TaskType } from "@/types";
import { TaskIcon } from "./TaskIcon";
import { cn } from "@/utils/cn";

type TaskTypeCardProps = {
  type: TaskType;
  title: string;
  description: string;
  onClick: () => void;
  className?: string;
};

export function TaskTypeCard({
  type,
  title,
  description,
  onClick,
  className,
}: TaskTypeCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-start gap-4 rounded-md border border-neutral-200 p-4 text-left transition-all hover:border-primary hover:bg-primary/5",
        className
      )}
    >
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-neutral-100">
        <TaskIcon type={type} size="lg" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-navy-900">{title}</p>
        <p className="mt-0.5 text-small text-neutral-500">{description}</p>
      </div>
    </button>
  );
}
