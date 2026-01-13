"use client";

import {
  BookOpen,
  CheckCircle,
  Users,
  TrendingUp,
  Eye,
  Clock
} from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/utils/cn";

type Stat = {
  label: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color: string;
};

type AnalyticsStatsProps = {
  totalTrainings: number;
  publishedTrainings: number;
  totalViews: number;
  totalCompletions: number;
  avgCompletionTime: number;
  activeUsers: number;
};

export function AnalyticsStats({
  totalTrainings,
  publishedTrainings,
  totalViews,
  totalCompletions,
  avgCompletionTime,
  activeUsers,
}: AnalyticsStatsProps) {
  const stats: Stat[] = [
    {
      label: "Total Trainings",
      value: totalTrainings,
      icon: <BookOpen className="h-5 w-5" />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Published",
      value: publishedTrainings,
      change: 12,
      icon: <CheckCircle className="h-5 w-5" />,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Total Views",
      value: totalViews.toLocaleString(),
      change: 24,
      icon: <Eye className="h-5 w-5" />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Completions",
      value: totalCompletions.toLocaleString(),
      change: 18,
      icon: <TrendingUp className="h-5 w-5" />,
      color: "bg-amber-100 text-amber-600",
    },
    {
      label: "Avg. Time",
      value: `${avgCompletionTime}m`,
      icon: <Clock className="h-5 w-5" />,
      color: "bg-cyan-100 text-cyan-600",
    },
    {
      label: "Active Users",
      value: activeUsers,
      change: 8,
      icon: <Users className="h-5 w-5" />,
      color: "bg-pink-100 text-pink-600",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-4">
          <div className="flex items-start justify-between">
            <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", stat.color)}>
              {stat.icon}
            </div>
            {stat.change !== undefined && (
              <span className="flex items-center text-small font-medium text-green-600">
                <TrendingUp className="mr-0.5 h-3 w-3" />
                {stat.change}%
              </span>
            )}
          </div>
          <div className="mt-3">
            <p className="text-h2 text-navy-900">{stat.value}</p>
            <p className="text-small text-neutral-500">{stat.label}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
