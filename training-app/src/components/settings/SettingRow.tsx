"use client";

import { cn } from "@/utils/cn";

type SettingRowProps = {
  label: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
};

export function SettingRow({
  label,
  description,
  children,
  className,
}: SettingRowProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between",
        "border-b border-neutral-100 last:border-0 last:pb-0 first:pt-0",
        className
      )}
    >
      <div className="flex-1">
        <p className="text-body font-medium text-navy-900">{label}</p>
        {description && (
          <p className="text-small text-neutral-500">{description}</p>
        )}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
