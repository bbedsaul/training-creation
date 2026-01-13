"use client";

import { Sparkles, Loader2 } from "lucide-react";
import { Card, ProgressBar } from "@/components/ui";
import { cn } from "@/utils/cn";

type GeneratingStateProps = {
  status: string;
  progress: number;
  className?: string;
};

export function GeneratingState({
  status,
  progress,
  className,
}: GeneratingStateProps) {
  return (
    <Card className={cn("p-8", className)}>
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5">
            <Sparkles className="h-10 w-10 text-primary" />
          </div>
          <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
          </div>
        </div>

        <h2 className="mb-2 text-h3 text-navy-900">Generating Your Training</h2>
        <p className="mb-6 text-body text-neutral-500">{status}</p>

        <div className="w-full max-w-md space-y-2">
          <ProgressBar value={progress} max={100} size="md" showLabel />
          <p className="text-small text-neutral-400">
            This may take a minute or two...
          </p>
        </div>

        <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
          <StatusItem
            label="Structure"
            isComplete={progress >= 40}
            isActive={progress >= 20 && progress < 40}
          />
          <StatusItem
            label="Content"
            isComplete={progress >= 80}
            isActive={progress >= 40 && progress < 80}
          />
          <StatusItem
            label="Review"
            isComplete={progress >= 100}
            isActive={progress >= 80 && progress < 100}
          />
        </div>
      </div>
    </Card>
  );
}

function StatusItem({
  label,
  isComplete,
  isActive,
}: {
  label: string;
  isComplete: boolean;
  isActive: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border px-4 py-3 text-center transition-all",
        isComplete
          ? "border-green-200 bg-green-50 text-green-700"
          : isActive
          ? "border-primary bg-primary/5 text-primary"
          : "border-neutral-200 bg-neutral-50 text-neutral-400"
      )}
    >
      <span className="text-small font-medium">{label}</span>
    </div>
  );
}
