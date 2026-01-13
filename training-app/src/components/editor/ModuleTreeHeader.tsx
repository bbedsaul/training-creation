"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type ModuleTreeHeaderProps = {
  moduleCount: number;
  onAddModule: () => void;
  className?: string;
};

export function ModuleTreeHeader({
  moduleCount,
  onAddModule,
  className,
}: ModuleTreeHeaderProps) {
  return (
    <div
      className={cn("flex items-center justify-between mb-4", className)}
    >
      <div>
        <h2 className="text-h3 text-navy-900">Content</h2>
        <p className="text-small text-neutral-500">
          {moduleCount} {moduleCount === 1 ? "module" : "modules"}
        </p>
      </div>
      <Button size="sm" onClick={onAddModule}>
        <Plus className="mr-1.5 h-4 w-4" />
        Add Module
      </Button>
    </div>
  );
}
