"use client";

import { cn } from "@/utils/cn";

type FormGroupProps = {
  children: React.ReactNode;
  label?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

export function FormGroup({
  children,
  label,
  error,
  required,
  className,
}: FormGroupProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label className="block text-small font-medium text-neutral-700">
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}
      {children}
      {error && <p className="text-small text-red-500">{error}</p>}
    </div>
  );
}
