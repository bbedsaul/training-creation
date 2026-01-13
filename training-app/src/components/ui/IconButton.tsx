"use client";

import { forwardRef } from "react";
import { cn } from "@/utils/cn";
import type { LucideIcon } from "lucide-react";

type IconButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type IconButtonSize = "sm" | "md" | "lg";

type IconButtonProps = {
  icon: LucideIcon;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  label: string;
  badge?: number;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">;

const variantStyles: Record<IconButtonVariant, string> = {
  primary: cn(
    "bg-primary text-white",
    "hover:bg-primary-hover active:bg-primary"
  ),
  secondary: cn(
    "bg-white text-neutral-700 border border-neutral-200",
    "hover:bg-neutral-50 active:bg-neutral-100"
  ),
  ghost: cn(
    "bg-transparent text-neutral-700",
    "hover:bg-neutral-100 active:bg-neutral-200"
  ),
  danger: cn(
    "bg-transparent text-red-500",
    "hover:bg-red-50 active:bg-red-100"
  ),
};

const sizeStyles: Record<IconButtonSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

const iconSizeStyles: Record<IconButtonSize, string> = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon: Icon,
      variant = "ghost",
      size = "md",
      label,
      badge,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        aria-label={label}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full transition-all",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        <Icon className={iconSizeStyles[size]} />
        {badge !== undefined && badge > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-caption font-medium text-white">
            {badge > 99 ? "99+" : badge}
          </span>
        )}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";
