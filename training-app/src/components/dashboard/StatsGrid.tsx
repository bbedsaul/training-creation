"use client";

import {
  BookOpen,
  CheckCircle,
  Clock,
  FileText,
} from "lucide-react";
import { StatCard } from "./StatCard";

type DashboardStats = {
  totalTrainings: number;
  publishedCount: number;
  inReviewCount: number;
  draftCount: number;
};

type StatsGridProps = {
  stats: DashboardStats;
  isLoading?: boolean;
};

export function StatsGrid({ stats, isLoading }: StatsGridProps) {
  const statItems = [
    {
      label: "Total Trainings",
      value: stats.totalTrainings,
      icon: <BookOpen className="h-5 w-5" />,
    },
    {
      label: "Published",
      value: stats.publishedCount,
      icon: <CheckCircle className="h-5 w-5" />,
    },
    {
      label: "In Review",
      value: stats.inReviewCount,
      icon: <Clock className="h-5 w-5" />,
    },
    {
      label: "Drafts",
      value: stats.draftCount,
      icon: <FileText className="h-5 w-5" />,
    },
  ];

  if (isLoading) {
    return (
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-md bg-white p-4 shadow-subtle"
          >
            <div className="h-4 w-20 rounded bg-neutral-200" />
            <div className="mt-2 h-8 w-12 rounded bg-neutral-200" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
      {statItems.map((stat) => (
        <StatCard
          key={stat.label}
          label={stat.label}
          value={stat.value}
          icon={stat.icon}
        />
      ))}
    </div>
  );
}
