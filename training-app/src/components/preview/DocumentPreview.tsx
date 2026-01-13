"use client";

import { FileText, Clock, BookOpen } from "lucide-react";

type DocumentPreviewProps = {
  title: string;
  content: string;
  estimatedReadTime?: number;
  onComplete?: () => void;
};

export function DocumentPreview({
  title,
  content,
  estimatedReadTime,
  onComplete,
}: DocumentPreviewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-h3 text-navy-900">{title}</h2>
          {estimatedReadTime && (
            <div className="mt-2 flex items-center gap-1 text-small text-neutral-500">
              <Clock className="h-4 w-4" />
              <span>{estimatedReadTime} min read</span>
            </div>
          )}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
          <FileText className="h-5 w-5" />
        </div>
      </div>

      <article
        className="prose prose-neutral max-w-none prose-headings:text-navy-900 prose-p:text-neutral-600 prose-a:text-primary prose-strong:text-navy-900"
        dangerouslySetInnerHTML={{ __html: content }}
      />

      <div className="flex items-center justify-between rounded-lg border border-neutral-100 bg-neutral-50 p-4">
        <div className="flex items-center gap-2 text-neutral-500">
          <BookOpen className="h-5 w-5" />
          <span className="text-small">Finished reading?</span>
        </div>
        <button
          onClick={onComplete}
          className="rounded-lg bg-primary px-4 py-2 text-small font-medium text-white hover:bg-primary-hover transition-colors"
        >
          Mark as Complete
        </button>
      </div>
    </div>
  );
}
