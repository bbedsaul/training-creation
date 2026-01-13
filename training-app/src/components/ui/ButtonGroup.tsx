"use client";

import { cn } from "@/utils/cn";

type ButtonGroupProps = {
  children: React.ReactNode;
  className?: string;
};

export function ButtonGroup({ children, className }: ButtonGroupProps) {
  return (
    <div
      className={cn(
        "inline-flex rounded-sm border border-neutral-200",
        "[&>button]:rounded-none [&>button]:border-0 [&>button]:border-r [&>button]:border-neutral-200",
        "[&>button:first-child]:rounded-l-sm [&>button:last-child]:rounded-r-sm [&>button:last-child]:border-r-0",
        className
      )}
    >
      {children}
    </div>
  );
}
