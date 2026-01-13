"use client";

import { BookOpen, CheckCircle, Clock, Users } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/utils/cn";

type ProfileStatsProps = {
  trainingsCreated: number;
  trainingsPublished: number;
  reviewsPending: number;
  collaborations: number;
  className?: string;
};

export function ProfileStats({
  trainingsCreated,
  trainingsPublished,
  reviewsPending,
  collaborations,
  className,
}: ProfileStatsProps) {
  const stats = [
    {
      label: "Trainings Created",
      value: trainingsCreated,
      icon: BookOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      label: "Published",
      value: trainingsPublished,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      label: "Pending Reviews",
      value: reviewsPending,
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      label: "Collaborations",
      value: collaborations,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {stats.map((stat) => (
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
              <p className="text-h3 text-navy-900">{stat.value}</p>
              <p className="text-small text-neutral-500">{stat.label}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
