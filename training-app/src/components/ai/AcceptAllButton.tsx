"use client";

import { CheckCircle } from "lucide-react";
import { Button, Spinner } from "@/components/ui";
import { cn } from "@/utils/cn";

type AcceptAllButtonProps = {
  onClick: () => void;
  isLoading?: boolean;
  acceptedCount: number;
  totalCount: number;
  className?: string;
};

export function AcceptAllButton({
  onClick,
  isLoading,
  acceptedCount,
  totalCount,
  className,
}: AcceptAllButtonProps) {
  const allAccepted = acceptedCount === totalCount;

  return (
    <Button
      onClick={onClick}
      disabled={isLoading}
      className={cn(
        allAccepted
          ? "bg-green-600 hover:bg-green-700"
          : "bg-primary hover:bg-primary/90",
        className
      )}
    >
      {isLoading ? (
        <>
          <Spinner size="sm" className="mr-2" />
          Saving...
        </>
      ) : (
        <>
          <CheckCircle className="mr-2 h-4 w-4" />
          {allAccepted ? "Save Training" : `Accept All & Save`}
        </>
      )}
    </Button>
  );
}
