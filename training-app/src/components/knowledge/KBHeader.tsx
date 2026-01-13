"use client";

import { Database } from "lucide-react";

type KBHeaderProps = {
  title?: string;
  description?: string;
};

export function KBHeader({
  title = "Knowledge Base",
  description = "Upload documents, add URLs, or enter text to build your training knowledge base. AI will use these sources to generate relevant content.",
}: KBHeaderProps) {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg">
        <Database className="h-7 w-7" />
      </div>
      <div>
        <h1 className="text-h1 text-navy-900">{title}</h1>
        <p className="mt-1 text-body text-neutral-500">{description}</p>
      </div>
    </div>
  );
}
