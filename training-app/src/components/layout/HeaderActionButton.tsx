"use client";

import { cn } from "@/utils/cn";
import type { LucideIcon } from "lucide-react";

type HeaderActionButtonProps = {
  icon: LucideIcon;
  onClick?: () => void;
  label: string;
  className?: string;
  badge?: number;
};

export function HeaderActionButton({
  icon: Icon,
  onClick,
  label,
  className,
  badge,
}: HeaderActionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center rounded-full text-neutral-700",
        "transition-colors hover:bg-neutral-100 active:bg-neutral-200",
        className
      )}
      aria-label={label}
    >
      <Icon className="h-5 w-5" />
      {badge !== undefined && badge > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-caption font-medium text-white">
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </button>
  );
}
