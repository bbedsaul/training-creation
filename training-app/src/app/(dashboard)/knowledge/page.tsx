"use client";

import { useState, useEffect, useCallback } from "react";
import {
  KBHeader,
  KBStats,
  KBActionButtons,
  KBSourceList,
  SourceDetailSheet,
  AddURLModal,
  AddTextModal,
  FileUploadZone,
  KnowledgeSource,
} from "@/components/knowledge";

type KBStats = {
  total: number;
  ready: number;
  processing: number;
  error: number;
};

export default function KnowledgeBasePage() {
  const [sources, setSources] = useState<KnowledgeSource[]>([]);
  const [stats, setStats] = useState<KBStats>({
    total: 0,
    ready: 0,
    processing: 0,
    error: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSource, setSelectedSource] = useState<KnowledgeSource | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showURLModal, setShowURLModal] = useState(false);
  const [showTextModal, setShowTextModal] = useState(false);

  const fetchSources = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/knowledge");
      if (!response.ok) throw new Error("Failed to fetch sources");

      const data = await response.json();
      setSources(data.data || []);
      setStats(data.stats || { total: 0, ready: 0, processing: 0, error: 0 });
    } catch (error) {
      console.error("Failed to fetch knowledge sources:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSources();
  }, [fetchSources]);

  // Poll for updates when there are processing sources
  useEffect(() => {
    if (stats.processing > 0) {
      const interval = setInterval(fetchSources, 5000);
      return () => clearInterval(interval);
    }
  }, [stats.processing, fetchSources]);

  const handleAddURL = async (url: string, name: string) => {
    const response = await fetch("/api/knowledge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "url", name, url }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Failed to add URL");
    }

    await fetchSources();
  };

  const handleAddText = async (name: string, content: string) => {
    const response = await fetch("/api/knowledge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "text", name, content }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Failed to add text");
    }

    await fetchSources();
  };

  const handleUploadFiles = async (files: File[]) => {
    // In production, you would upload files to storage and process them
    // For now, we'll create placeholder sources
    for (const file of files) {
      await fetch("/api/knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "document",
          name: file.name,
          content: `Uploaded file: ${file.name}`,
        }),
      });
    }

    await fetchSources();
  };

  const handleDeleteSource = async (source: KnowledgeSource) => {
    const response = await fetch(`/api/knowledge?id=${source.id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      console.error("Failed to delete source");
      return;
    }

    setSelectedSource(null);
    await fetchSources();
  };

  const handleRetrySource = async (source: KnowledgeSource) => {
    // In production, this would re-trigger processing
    console.log("Retry processing:", source.id);
  };

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      <KBHeader />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <KBStats
          total={stats.total}
          ready={stats.ready}
          processing={stats.processing}
          error={stats.error}
          className="flex-1"
        />
      </div>

      <KBActionButtons
        onUpload={() => setShowUploadModal(true)}
        onAddURL={() => setShowURLModal(true)}
        onAddText={() => setShowTextModal(true)}
        className="mb-6"
      />

      <KBSourceList
        sources={sources}
        isLoading={isLoading}
        onViewSource={setSelectedSource}
        onDeleteSource={handleDeleteSource}
        onRetrySource={handleRetrySource}
      />

      {/* Source Detail Sheet */}
      <SourceDetailSheet
        source={selectedSource}
        isOpen={!!selectedSource}
        onClose={() => setSelectedSource(null)}
        onDelete={() => selectedSource && handleDeleteSource(selectedSource)}
        onRetry={
          selectedSource?.status === "error"
            ? () => selectedSource && handleRetrySource(selectedSource)
            : undefined
        }
      />

      {/* Add Modals */}
      <FileUploadZone
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleUploadFiles}
      />

      <AddURLModal
        isOpen={showURLModal}
        onClose={() => setShowURLModal(false)}
        onAdd={handleAddURL}
      />

      <AddTextModal
        isOpen={showTextModal}
        onClose={() => setShowTextModal(false)}
        onAdd={handleAddText}
      />
    </div>
  );
}
