"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

type SpinnerSize = "sm" | "md" | "lg";

type SpinnerProps = {
  size?: SpinnerSize;
  className?: string;
};

const sizeStyles: Record<SpinnerSize, string> = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

export function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <Loader2
      className={cn("animate-spin text-primary", sizeStyles[size], className)}
      aria-label="Loading"
    />
  );
}

type FullPageSpinnerProps = {
  message?: string;
};

export function FullPageSpinner({ message }: FullPageSpinnerProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <Spinner size="lg" />
      {message && (
        <p className="mt-4 text-body text-neutral-400">{message}</p>
      )}
    </div>
  );
}
