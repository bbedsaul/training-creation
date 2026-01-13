"use client";

import { Sparkles } from "lucide-react";

type AIHeaderProps = {
  title?: string;
  description?: string;
};

export function AIHeader({
  title = "AI Training Generator",
  description = "Create comprehensive training content powered by AI. Provide a topic and let our AI generate a complete training outline with modules and tasks.",
}: AIHeaderProps) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg">
        <Sparkles className="h-7 w-7" />
      </div>
      <div>
        <h1 className="text-h1 text-navy-900">{title}</h1>
        <p className="mt-1 text-body text-neutral-500">{description}</p>
      </div>
    </div>
  );
}
