"use client";

import Link from "next/link";
import { Plus, Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";

export function QuickActions() {
  return (
    <div className="mb-8">
      <h2 className="mb-4 text-h3 text-navy-900">Quick Actions</h2>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/trainings/new"
          className={cn(
            "inline-flex h-10 items-center justify-center gap-2 rounded-sm px-4 font-medium transition-all",
            "bg-primary text-white shadow-primary-button",
            "hover:bg-primary-hover active:bg-primary",
            "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2"
          )}
        >
          <Plus className="h-4 w-4" />
          New Training
        </Link>
        <Link
          href="/generate"
          className={cn(
            "inline-flex h-10 items-center justify-center gap-2 rounded-sm px-4 font-medium transition-all",
            "bg-accent text-white shadow-accent-button",
            "hover:bg-accent-hover active:bg-accent",
            "focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2"
          )}
        >
          <Sparkles className="h-4 w-4" />
          AI Generate
        </Link>
      </div>
    </div>
  );
}
