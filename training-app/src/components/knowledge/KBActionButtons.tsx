"use client";

import { Upload, Link, FileText } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type KBActionButtonsProps = {
  onUpload: () => void;
  onAddURL: () => void;
  onAddText: () => void;
  className?: string;
};

export function KBActionButtons({
  onUpload,
  onAddURL,
  onAddText,
  className,
}: KBActionButtonsProps) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <Button onClick={onUpload}>
        <Upload className="mr-2 h-4 w-4" />
        Upload Files
      </Button>
      <Button variant="secondary" onClick={onAddURL}>
        <Link className="mr-2 h-4 w-4" />
        Add URL
      </Button>
      <Button variant="secondary" onClick={onAddText}>
        <FileText className="mr-2 h-4 w-4" />
        Add Text
      </Button>
    </div>
  );
}
