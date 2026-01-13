"use client";

import { Save, History, Share2, Send, Eye } from "lucide-react";
import { Training } from "@/types";
import { ActionChip } from "./ActionChip";
import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type EditorActionBarProps = {
  training: Training;
  onSave: () => void;
  onPreview: () => void;
  onHistory: () => void;
  onShare: () => void;
  onSubmit: () => void;
  isSaving?: boolean;
  hasUnsavedChanges?: boolean;
  className?: string;
};

export function EditorActionBar({
  training,
  onSave,
  onPreview,
  onHistory,
  onShare,
  onSubmit,
  isSaving,
  hasUnsavedChanges,
  className,
}: EditorActionBarProps) {
  const canSubmit = training.status === "draft";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-4",
        className
      )}
    >
      <ActionChip
        icon={<Save className="h-4 w-4" />}
        label={isSaving ? "Saving..." : hasUnsavedChanges ? "Save*" : "Saved"}
        onClick={onSave}
        variant={hasUnsavedChanges ? "primary" : "default"}
        disabled={isSaving || !hasUnsavedChanges}
      />

      <ActionChip
        icon={<Eye className="h-4 w-4" />}
        label="Preview"
        onClick={onPreview}
      />

      <ActionChip
        icon={<History className="h-4 w-4" />}
        label="History"
        onClick={onHistory}
      />

      <ActionChip
        icon={<Share2 className="h-4 w-4" />}
        label="Share"
        onClick={onShare}
      />

      <div className="flex-1" />

      {canSubmit && (
        <Button onClick={onSubmit} size="sm">
          <Send className="mr-1.5 h-4 w-4" />
          Submit for Review
        </Button>
      )}
    </div>
  );
}
