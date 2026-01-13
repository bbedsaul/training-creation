"use client";

import { cn } from "@/utils/cn";

type ActionChipProps = {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  variant?: "default" | "primary" | "accent" | "danger";
  disabled?: boolean;
  className?: string;
};

const variantStyles = {
  default: "bg-neutral-100 text-neutral-700 hover:bg-neutral-200",
  primary: "bg-primary/10 text-primary hover:bg-primary/20",
  accent: "bg-accent/10 text-accent hover:bg-accent/20",
  danger: "bg-red-100 text-red-600 hover:bg-red-200",
};

export function ActionChip({
  icon,
  label,
  onClick,
  variant = "default",
  disabled,
  className,
}: ActionChipProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-small font-medium transition-colors",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantStyles[variant],
        className
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
