"use client";

import { useState, useEffect } from "react";
import { Database, ChevronDown, ChevronUp, Search } from "lucide-react";
import { Input, Spinner, EmptyState } from "@/components/ui";
import { SourceChip, KnowledgeSource } from "./SourceChip";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/utils/cn";

type KnowledgeSourceSelectorProps = {
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
  className?: string;
};

export function KnowledgeSourceSelector({
  selectedIds,
  onSelectionChange,
  className,
}: KnowledgeSourceSelectorProps) {
  const [sources, setSources] = useState<KnowledgeSource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchSources();
  }, []);

  const fetchSources = async () => {
    try {
      setIsLoading(true);
      const supabase = createClient();

      const { data, error } = await supabase
        .from("knowledge_sources")
        .select("id, name, type, status")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setSources((data as KnowledgeSource[]) || []);
    } catch (error) {
      console.error("Failed to fetch knowledge sources:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSource = (sourceId: string) => {
    if (selectedIds.includes(sourceId)) {
      onSelectionChange(selectedIds.filter((id) => id !== sourceId));
    } else {
      onSelectionChange([...selectedIds, sourceId]);
    }
  };

  const readySources = sources.filter((s) => s.status === "ready");
  const filteredSources = readySources.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const selectedSources = sources.filter((s) => selectedIds.includes(s.id));

  return (
    <div className={cn("space-y-3", className)}>
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 py-3 text-left transition-colors hover:border-primary/30"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Database className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-body font-medium text-navy-900">
              Knowledge Sources
            </p>
            <p className="text-small text-neutral-500">
              {selectedIds.length === 0
                ? "Optional: Select sources to guide AI"
                : `${selectedIds.length} source${selectedIds.length !== 1 ? "s" : ""} selected`}
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-neutral-400" />
        ) : (
          <ChevronDown className="h-5 w-5 text-neutral-400" />
        )}
      </button>

      {/* Selected sources preview when collapsed */}
      {!isExpanded && selectedSources.length > 0 && (
        <div className="flex flex-wrap gap-2 px-1">
          {selectedSources.map((source) => (
            <SourceChip
              key={source.id}
              source={source}
              isSelected
              onSelect={() => toggleSource(source.id)}
            />
          ))}
        </div>
      )}

      {/* Expanded panel */}
      {isExpanded && (
        <div className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
          {sources.length > 5 && (
            <Input
              placeholder="Search sources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftElement={<Search className="h-4 w-4 text-neutral-400" />}
              className="mb-4"
            />
          )}

          {isLoading ? (
            <div className="flex items-center justify-center py-6">
              <Spinner size="md" />
            </div>
          ) : filteredSources.length === 0 ? (
            <EmptyState
              icon={Database}
              title={searchQuery ? "No matching sources" : "No knowledge sources"}
              description={
                searchQuery
                  ? "Try a different search term"
                  : "Add knowledge sources to enhance AI generation"
              }
            />
          ) : (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSources.map((source) => (
                <SourceChip
                  key={source.id}
                  source={source}
                  isSelected={selectedIds.includes(source.id)}
                  onSelect={() => toggleSource(source.id)}
                />
              ))}
            </div>
          )}

          <p className="mt-4 text-caption text-neutral-500">
            Selected sources will be used to provide context for AI generation
          </p>
        </div>
      )}
    </div>
  );
}
