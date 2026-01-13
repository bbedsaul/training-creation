"use client";

import { cn } from "@/utils/cn";

type CardVariant = "default" | "outlined" | "elevated";

type CardProps = {
  variant?: CardVariant;
  className?: string;
  children: React.ReactNode;
};

const variantStyles: Record<CardVariant, string> = {
  default: "bg-white shadow-subtle",
  outlined: "bg-white border border-neutral-200",
  elevated: "bg-white shadow-card",
};

export function Card({ variant = "default", className, children }: CardProps) {
  return (
    <div className={cn("rounded-md", variantStyles[variant], className)}>
      {children}
    </div>
  );
}

type CardHeaderProps = {
  className?: string;
  children: React.ReactNode;
};

export function CardHeader({ className, children }: CardHeaderProps) {
  return (
    <div className={cn("border-b border-neutral-200 px-4 py-3", className)}>
      {children}
    </div>
  );
}

type CardContentProps = {
  className?: string;
  children: React.ReactNode;
};

export function CardContent({ className, children }: CardContentProps) {
  return <div className={cn("p-4", className)}>{children}</div>;
}

type CardFooterProps = {
  className?: string;
  children: React.ReactNode;
};

export function CardFooter({ className, children }: CardFooterProps) {
  return (
    <div
      className={cn(
        "border-t border-neutral-200 px-4 py-3",
        className
      )}
    >
      {children}
    </div>
  );
}
