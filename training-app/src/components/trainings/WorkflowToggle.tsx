"use client";

import { Sparkles, FileText } from "lucide-react";
import { cn } from "@/utils/cn";

type WorkflowToggleProps = {
  value: "manual" | "ai";
  onChange: (value: "manual" | "ai") => void;
  className?: string;
};

export function WorkflowToggle({ value, onChange, className }: WorkflowToggleProps) {
  return (
    <div className={cn("grid grid-cols-2 gap-3", className)}>
      <button
        type="button"
        onClick={() => onChange("manual")}
        className={cn(
          "flex flex-col items-center gap-3 rounded-md border-2 p-4 transition-all",
          value === "manual"
            ? "border-primary bg-primary/5"
            : "border-neutral-200 hover:border-neutral-300"
        )}
      >
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full",
            value === "manual" ? "bg-primary text-white" : "bg-neutral-100 text-neutral-500"
          )}
        >
          <FileText className="h-6 w-6" />
        </div>
        <div className="text-center">
          <p
            className={cn(
              "text-body font-medium",
              value === "manual" ? "text-primary" : "text-navy-900"
            )}
          >
            Manual Creation
          </p>
          <p className="mt-1 text-small text-neutral-500">
            Build your training from scratch
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={() => onChange("ai")}
        className={cn(
          "flex flex-col items-center gap-3 rounded-md border-2 p-4 transition-all",
          value === "ai"
            ? "border-accent bg-accent/5"
            : "border-neutral-200 hover:border-neutral-300"
        )}
      >
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full",
            value === "ai" ? "bg-accent text-white" : "bg-neutral-100 text-neutral-500"
          )}
        >
          <Sparkles className="h-6 w-6" />
        </div>
        <div className="text-center">
          <p
            className={cn(
              "text-body font-medium",
              value === "ai" ? "text-accent" : "text-navy-900"
            )}
          >
            AI Generation
          </p>
          <p className="mt-1 text-small text-neutral-500">
            Let AI create your training
          </p>
        </div>
      </button>
    </div>
  );
}
