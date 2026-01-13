"use client";

import { Check } from "lucide-react";
import { TrainingStatus } from "@/types";
import { cn } from "@/utils/cn";

type WorkflowStep = {
  status: TrainingStatus;
  label: string;
  description: string;
};

const workflowSteps: WorkflowStep[] = [
  {
    status: "draft",
    label: "Draft",
    description: "In progress",
  },
  {
    status: "in_review",
    label: "In Review",
    description: "Awaiting approval",
  },
  {
    status: "approved",
    label: "Approved",
    description: "Ready to publish",
  },
  {
    status: "published",
    label: "Published",
    description: "Live for learners",
  },
];

type WorkflowStepperProps = {
  currentStatus: TrainingStatus;
  className?: string;
};

export function WorkflowStepper({ currentStatus, className }: WorkflowStepperProps) {
  const currentIndex = workflowSteps.findIndex((s) => s.status === currentStatus);

  // Handle archived status specially
  if (currentStatus === "archived") {
    return (
      <div className={cn("text-center py-4", className)}>
        <p className="text-body text-neutral-500">
          This training has been archived
        </p>
      </div>
    );
  }

  return (
    <div className={cn("", className)}>
      <div className="relative">
        {/* Progress line */}
        <div className="absolute left-4 top-4 h-[calc(100%-32px)] w-0.5 bg-neutral-200" />
        <div
          className="absolute left-4 top-4 w-0.5 bg-primary transition-all"
          style={{
            height: `calc(${(currentIndex / (workflowSteps.length - 1)) * 100}% - 32px)`,
          }}
        />

        {/* Steps */}
        <div className="relative space-y-6">
          {workflowSteps.map((step, index) => {
            const isCompleted = index < currentIndex;
            const isCurrent = index === currentIndex;
            const isPending = index > currentIndex;

            return (
              <div key={step.status} className="flex items-start gap-4">
                {/* Step indicator */}
                <div
                  className={cn(
                    "relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                    isCompleted && "border-primary bg-primary text-white",
                    isCurrent && "border-primary bg-white text-primary",
                    isPending && "border-neutral-300 bg-white text-neutral-400"
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span className="text-small font-semibold">{index + 1}</span>
                  )}
                </div>

                {/* Step content */}
                <div className="flex-1 pt-1">
                  <p
                    className={cn(
                      "text-body font-medium",
                      isCurrent ? "text-primary" : isCompleted ? "text-navy-900" : "text-neutral-400"
                    )}
                  >
                    {step.label}
                  </p>
                  <p className="text-small text-neutral-500">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
