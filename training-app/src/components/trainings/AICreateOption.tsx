"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";

type AICreateOptionProps = {
  className?: string;
};

export function AICreateOption({ className }: AICreateOptionProps) {
  return (
    <Link
      href="/generate"
      className={cn(
        "flex items-center gap-4 rounded-md border-2 border-dashed border-accent/30 bg-accent/5 p-4 transition-all hover:border-accent/50 hover:bg-accent/10",
        className
      )}
    >
      <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-accent">
        <Sparkles className="h-6 w-6 text-white" />
      </div>
      <div className="flex-1">
        <p className="text-body font-medium text-accent">
          Generate with AI
        </p>
        <p className="mt-0.5 text-small text-neutral-600">
          Describe what you want to teach and let AI create a complete training structure
        </p>
      </div>
      <ArrowRight className="h-5 w-5 flex-shrink-0 text-accent" />
    </Link>
  );
}
