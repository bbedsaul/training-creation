"use client";

import { forwardRef } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

type AISparkleButtonProps = {
  isLoading?: boolean;
  size?: "sm" | "md";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const AISparkleButton = forwardRef<
  HTMLButtonElement,
  AISparkleButtonProps
>(({ isLoading = false, size = "md", className, disabled, ...props }, ref) => {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
  };

  const iconSizeClasses = {
    sm: "h-3.5 w-3.5",
    md: "h-4 w-4",
  };

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-all",
        "bg-gradient-to-r from-accent to-orange-400 text-white",
        "hover:from-accent-hover hover:to-orange-300 hover:shadow-accent-button",
        "focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClasses[size],
        className
      )}
      aria-label="AI suggestions"
      {...props}
    >
      {isLoading ? (
        <Loader2 className={cn("animate-spin", iconSizeClasses[size])} />
      ) : (
        <Sparkles className={iconSizeClasses[size]} />
      )}
    </button>
  );
});

AISparkleButton.displayName = "AISparkleButton";
