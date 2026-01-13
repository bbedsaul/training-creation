"use client";

import { forwardRef } from "react";
import { cn } from "@/utils/cn";
import type { LucideIcon } from "lucide-react";

type FABVariant = "primary" | "accent";
type FABSize = "md" | "lg";

type FloatingActionButtonProps = {
  icon: LucideIcon;
  variant?: FABVariant;
  size?: FABSize;
  label: string;
  extended?: boolean;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">;

const variantStyles: Record<FABVariant, string> = {
  primary: cn(
    "bg-primary text-white shadow-primary-button",
    "hover:bg-primary-hover active:bg-primary"
  ),
  accent: cn(
    "bg-accent text-white shadow-accent-button",
    "hover:bg-accent-hover active:bg-accent"
  ),
};

const sizeStyles: Record<FABSize, string> = {
  md: "h-14 w-14",
  lg: "h-16 w-16",
};

const extendedSizeStyles: Record<FABSize, string> = {
  md: "h-14 px-6",
  lg: "h-16 px-8",
};

const iconSizeStyles: Record<FABSize, string> = {
  md: "h-6 w-6",
  lg: "h-7 w-7",
};

export const FloatingActionButton = forwardRef<
  HTMLButtonElement,
  FloatingActionButtonProps
>(
  (
    {
      icon: Icon,
      variant = "primary",
      size = "md",
      label,
      extended = false,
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
          "fixed bottom-20 right-4 z-40 inline-flex items-center justify-center rounded-full transition-all md:bottom-8",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          variantStyles[variant],
          extended ? extendedSizeStyles[size] : sizeStyles[size],
          extended && "gap-2",
          className
        )}
        {...props}
      >
        <Icon className={iconSizeStyles[size]} />
        {extended && (
          <span className="text-body font-medium">{label}</span>
        )}
      </button>
    );
  }
);

FloatingActionButton.displayName = "FloatingActionButton";
