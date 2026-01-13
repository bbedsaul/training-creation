"use client";

import { forwardRef } from "react";
import { cn } from "@/utils/cn";

type ToggleProps = {
  label?: string;
  description?: string;
  error?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, description, error, className, id, ...props }, ref) => {
    const toggleId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex items-start justify-between gap-3">
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <label
                htmlFor={toggleId}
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
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            id={toggleId}
            className={cn(
              "peer h-6 w-11 cursor-pointer appearance-none rounded-full bg-neutral-200 transition-colors",
              "checked:bg-primary",
              "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2",
              "disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            {...props}
          />
          <div
            className={cn(
              "pointer-events-none absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
              "peer-checked:translate-x-5"
            )}
          />
        </div>
      </div>
    );
  }
);

Toggle.displayName = "Toggle";
