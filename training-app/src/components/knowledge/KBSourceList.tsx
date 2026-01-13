"use client";

import { Database } from "lucide-react";
import { EmptyState, Spinner } from "@/components/ui";
import { KBSourceItem, KnowledgeSource } from "./KBSourceItem";
import { cn } from "@/utils/cn";

type KBSourceListProps = {
  sources: KnowledgeSource[];
  isLoading?: boolean;
  onViewSource: (source: KnowledgeSource) => void;
  onDeleteSource: (source: KnowledgeSource) => void;
  onRetrySource?: (source: KnowledgeSource) => void;
  className?: string;
};

export function KBSourceList({
  sources,
  isLoading,
  onViewSource,
  onDeleteSource,
  onRetrySource,
  className,
}: KBSourceListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spinner size="lg" />
      </div>
    );
  }

  if (sources.length === 0) {
    return (
      <EmptyState
        icon={Database}
        title="No knowledge sources yet"
        description="Upload documents, add URLs, or enter text to build your knowledge base."
        className={className}
      />
    );
  }

  return (
    <div className={cn("space-y-3", className)}>
      {sources.map((source) => (
        <KBSourceItem
          key={source.id}
          source={source}
          onView={() => onViewSource(source)}
          onDelete={() => onDeleteSource(source)}
          onRetry={onRetrySource ? () => onRetrySource(source) : undefined}
        />
      ))}
    </div>
  );
}
