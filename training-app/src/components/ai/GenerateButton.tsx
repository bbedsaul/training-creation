"use client";

import { Sparkles } from "lucide-react";
import { Button, Spinner } from "@/components/ui";
import { cn } from "@/utils/cn";

type GenerateButtonProps = {
  onClick: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  label?: string;
};

export function GenerateButton({
  onClick,
  isLoading,
  disabled,
  className,
  label = "Generate Training",
}: GenerateButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        "relative overflow-hidden bg-gradient-to-r from-primary to-primary/80 px-8 py-3 text-body font-semibold",
        "hover:from-primary/90 hover:to-primary/70",
        "disabled:from-neutral-300 disabled:to-neutral-300",
        className
      )}
    >
      {isLoading ? (
        <>
          <Spinner size="sm" className="mr-2" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-5 w-5" />
          {label}
        </>
      )}
    </Button>
  );
}
