"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle, RefreshCw, ArrowRight } from "lucide-react";
import { Card, Button } from "@/components/ui";
import { GeneratedTitleCard } from "./GeneratedTitleCard";
import { GeneratedModuleCard } from "./GeneratedModuleCard";
import { AcceptAllButton } from "./AcceptAllButton";
import { GenerationResult, GeneratedModule } from "./AIForm";
import { cn } from "@/utils/cn";

type GenerationResultsProps = {
  result: GenerationResult;
  onAcceptAll: () => Promise<void>;
  onRegenerate: () => void;
  className?: string;
};

export function GenerationResults({
  result,
  onAcceptAll,
  onRegenerate,
  className,
}: GenerationResultsProps) {
  const router = useRouter();
  const [title, setTitle] = useState(result.title);
  const [description, setDescription] = useState(result.description);
  const [modules, setModules] = useState(result.modules);
  const [acceptedModules, setAcceptedModules] = useState<Set<string>>(new Set());
  const [isSaving, setIsSaving] = useState(false);

  const handleModuleEdit = (moduleId: string, updates: Partial<GeneratedModule>) => {
    setModules((prev) =>
      prev.map((m) => (m.id === moduleId ? { ...m, ...updates } : m))
    );
  };

  const handleModuleAccept = (moduleId: string) => {
    setAcceptedModules((prev) => new Set([...Array.from(prev), moduleId]));
  };

  const handleModuleRegenerate = async (moduleId: string) => {
    // TODO: Implement module-level regeneration
    console.log("Regenerate module:", moduleId);
  };

  const handleAcceptAll = async () => {
    setIsSaving(true);
    try {
      await onAcceptAll();
      // Navigate to the training editor
      router.push(`/trainings/${result.id}/edit`);
    } finally {
      setIsSaving(false);
    }
  };

  const allModulesAccepted = modules.every((m) => acceptedModules.has(m.id));

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header with actions */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-h2 text-navy-900">Review Generated Content</h2>
          <p className="text-body text-neutral-500">
            Review and edit the generated training before saving
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onRegenerate}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Start Over
          </Button>
          <AcceptAllButton
            onClick={handleAcceptAll}
            isLoading={isSaving}
            acceptedCount={acceptedModules.size}
            totalCount={modules.length}
          />
        </div>
      </div>

      {/* Title card */}
      <GeneratedTitleCard
        title={title}
        description={description}
        onTitleChange={setTitle}
        onDescriptionChange={setDescription}
      />

      {/* Modules list */}
      <div className="space-y-4">
        <h3 className="text-h4 text-navy-900">
          Modules ({modules.length})
        </h3>
        {modules.map((module) => (
          <GeneratedModuleCard
            key={module.id}
            module={module}
            isAccepted={acceptedModules.has(module.id)}
            onEdit={(updates) => handleModuleEdit(module.id, updates)}
            onAccept={() => handleModuleAccept(module.id)}
            onRegenerate={() => handleModuleRegenerate(module.id)}
          />
        ))}
      </div>

      {/* Bottom actions */}
      <Card className="sticky bottom-4 flex items-center justify-between p-4">
        <div className="flex items-center gap-2 text-small text-neutral-500">
          <CheckCircle
            className={cn(
              "h-4 w-4",
              allModulesAccepted ? "text-green-500" : "text-neutral-300"
            )}
          />
          {acceptedModules.size} of {modules.length} modules accepted
        </div>
        <Button onClick={handleAcceptAll} isLoading={isSaving}>
          Save & Continue
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Card>
    </div>
  );
}
