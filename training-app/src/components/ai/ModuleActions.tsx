"use client";

import { Check, Pencil, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type ModuleActionsProps = {
  isAccepted: boolean;
  onEdit: () => void;
  onAccept: () => void;
  onRegenerate: () => void;
  className?: string;
};

export function ModuleActions({
  isAccepted,
  onEdit,
  onAccept,
  onRegenerate,
  className,
}: ModuleActionsProps) {
  return (
    <div className={cn("flex items-center gap-2 border-t border-neutral-100 pt-4", className)}>
      <Button variant="ghost" size="sm" onClick={onEdit}>
        <Pencil className="mr-1.5 h-4 w-4" />
        Edit
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={onRegenerate}
        className="text-amber-600 hover:bg-amber-50 hover:text-amber-700"
      >
        <RefreshCw className="mr-1.5 h-4 w-4" />
        Regenerate
      </Button>
      {!isAccepted && (
        <Button
          size="sm"
          onClick={onAccept}
          className="ml-auto"
        >
          <Check className="mr-1.5 h-4 w-4" />
          Accept
        </Button>
      )}
    </div>
  );
}
