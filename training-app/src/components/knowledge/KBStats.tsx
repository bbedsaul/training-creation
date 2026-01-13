"use client";

import { FileText, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/utils/cn";

type KBStatsProps = {
  total: number;
  ready: number;
  processing: number;
  error?: number;
  className?: string;
};

export function KBStats({
  total,
  ready,
  processing,
  error = 0,
  className,
}: KBStatsProps) {
  const stats = [
    {
      label: "Total Sources",
      value: total,
      icon: FileText,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Ready",
      value: ready,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      label: "Processing",
      value: processing,
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      label: "Errors",
      value: error,
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100",
      hidden: error === 0,
    },
  ];

  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {stats
        .filter((stat) => !stat.hidden)
        .map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg",
                  stat.bgColor
                )}
              >
                <stat.icon className={cn("h-5 w-5", stat.color)} />
              </div>
              <div>
                <p className="text-h2 text-navy-900">{stat.value}</p>
                <p className="text-small text-neutral-500">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
    </div>
  );
}
