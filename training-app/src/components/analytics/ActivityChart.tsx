"use client";

import { useState } from "react";
import { Card } from "@/components/ui";
import { cn } from "@/utils/cn";

type DataPoint = {
  label: string;
  value: number;
};

type ActivityChartProps = {
  title: string;
  data: DataPoint[];
  color?: string;
};

export function ActivityChart({
  title,
  data,
  color = "bg-primary",
}: ActivityChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-h4 text-navy-900">{title}</h3>
      <div className="flex h-48 items-end gap-2">
        {data.map((point, index) => {
          const height = maxValue > 0 ? (point.value / maxValue) * 100 : 0;
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={point.label}
              className="flex flex-1 flex-col items-center"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative flex h-full w-full flex-col justify-end">
                {isHovered && (
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-navy-900 px-2 py-1 text-small text-white">
                    {point.value.toLocaleString()}
                  </div>
                )}
                <div
                  className={cn(
                    "w-full rounded-t transition-all duration-200",
                    color,
                    isHovered ? "opacity-100" : "opacity-80"
                  )}
                  style={{ height: `${Math.max(height, 4)}%` }}
                />
              </div>
              <span className="mt-2 text-xs text-neutral-500">{point.label}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

// Pre-built chart components for common use cases
export function WeeklyActivityChart() {
  const data: DataPoint[] = [
    { label: "Mon", value: 45 },
    { label: "Tue", value: 62 },
    { label: "Wed", value: 38 },
    { label: "Thu", value: 71 },
    { label: "Fri", value: 55 },
    { label: "Sat", value: 23 },
    { label: "Sun", value: 18 },
  ];

  return <ActivityChart title="Weekly Activity" data={data} />;
}

export function MonthlyViewsChart() {
  const data: DataPoint[] = [
    { label: "Jan", value: 1200 },
    { label: "Feb", value: 1850 },
    { label: "Mar", value: 2100 },
    { label: "Apr", value: 1700 },
    { label: "May", value: 2400 },
    { label: "Jun", value: 3100 },
  ];

  return <ActivityChart title="Monthly Views" data={data} color="bg-purple-500" />;
}

export function TrainingCompletionsChart() {
  const data: DataPoint[] = [
    { label: "Week 1", value: 12 },
    { label: "Week 2", value: 18 },
    { label: "Week 3", value: 15 },
    { label: "Week 4", value: 24 },
  ];

  return <ActivityChart title="Completions This Month" data={data} color="bg-green-500" />;
}
