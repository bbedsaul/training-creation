"use client";

import { cn } from "@/utils/cn";

type StatCardProps = {
  label: string;
  value: number | string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
};

export function StatCard({ label, value, icon, trend, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-md bg-white p-4 shadow-subtle transition-shadow hover:shadow-card",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-caption text-neutral-400">{label}</p>
          <p className="mt-1 text-h2 text-navy-900">{value}</p>
          {trend && (
            <p
              className={cn(
                "mt-1 text-small font-medium",
                trend.isPositive ? "text-green-600" : "text-red-600"
              )}
            >
              {trend.isPositive ? "+" : "-"}
              {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 rounded-md bg-primary/10 p-2 text-primary">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
