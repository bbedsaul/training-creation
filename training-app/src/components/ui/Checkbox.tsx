"use client";

import { forwardRef } from "react";
import { Check } from "lucide-react";
import { cn } from "@/utils/cn";

type CheckboxProps = {
  label?: string;
  description?: string;
  error?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, error, className, id, ...props }, ref) => {
    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex items-start gap-3">
        <div className="relative flex items-center justify-center">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className={cn(
              "peer h-5 w-5 cursor-pointer appearance-none rounded border transition-colors",
              "checked:border-primary checked:bg-primary",
              "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error ? "border-red-500" : "border-neutral-300",
              className
            )}
            {...props}
          />
          <Check className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100" />
        </div>
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <label
                htmlFor={checkboxId}
                className="cursor-pointer text-body font-medium text-neutral-700"
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-small text-neutral-400">{description}</p>
            )}
            {error && <p className="mt-1 text-small text-red-500">{error}</p>}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
