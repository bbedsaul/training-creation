"use client";

import { forwardRef } from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/utils/cn";

type SearchInputProps = {
  onClear?: () => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ onClear, value, className, ...props }, ref) => {
    const hasValue = value && String(value).length > 0;

    return (
      <div className="relative w-full">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
          <Search className="h-4 w-4" />
        </div>
        <input
          ref={ref}
          type="search"
          value={value}
          className={cn(
            "w-full rounded-sm border border-neutral-200 bg-white py-2 pl-10 pr-10 text-body transition-colors",
            "placeholder:text-neutral-400",
            "focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary",
            "disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-400",
            "[&::-webkit-search-cancel-button]:hidden",
            className
          )}
          {...props}
        />
        {hasValue && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="absolute inset-y-0 right-0 flex items-center pr-3 text-neutral-400 hover:text-neutral-700"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);

SearchInput.displayName = "SearchInput";
