"use client";

import { useState, useEffect } from "react";
import { BarChart3 } from "lucide-react";
import {
  AnalyticsStats,
  WeeklyActivityChart,
  MonthlyViewsChart,
  TrainingCompletionsChart,
} from "@/components/analytics";
import { Card, Spinner } from "@/components/ui";

type AnalyticsData = {
  totalTrainings: number;
  publishedTrainings: number;
  totalViews: number;
  totalCompletions: number;
  avgCompletionTime: number;
  activeUsers: number;
  topTrainings: Array<{
    id: string;
    title: string;
    views: number;
    completions: number;
  }>;
};

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with mock data
    const loadAnalytics = async () => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setAnalytics({
        totalTrainings: 24,
        publishedTrainings: 18,
        totalViews: 12847,
        totalCompletions: 3421,
        avgCompletionTime: 45,
        activeUsers: 156,
        topTrainings: [
          { id: "1", title: "Onboarding Essentials", views: 2340, completions: 892 },
          { id: "2", title: "Safety Compliance 2024", views: 1856, completions: 721 },
          { id: "3", title: "Leadership Fundamentals", views: 1423, completions: 534 },
          { id: "4", title: "Customer Service Excellence", views: 1201, completions: 467 },
          { id: "5", title: "Product Knowledge", views: 987, completions: 389 },
        ],
      });
      setIsLoading(false);
    };

    loadAnalytics();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!analytics) {
    return null;
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg">
          <BarChart3 className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-h1 text-navy-900">Analytics</h1>
          <p className="text-body text-neutral-500">
            Track your training performance
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <AnalyticsStats
          totalTrainings={analytics.totalTrainings}
          publishedTrainings={analytics.publishedTrainings}
          totalViews={analytics.totalViews}
          totalCompletions={analytics.totalCompletions}
          avgCompletionTime={analytics.avgCompletionTime}
          activeUsers={analytics.activeUsers}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <WeeklyActivityChart />
          <MonthlyViewsChart />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <TrainingCompletionsChart />
          <Card className="p-6">
            <h3 className="mb-4 text-h4 text-navy-900">Top Performing Trainings</h3>
            <div className="space-y-3">
              {analytics.topTrainings.map((training, index) => (
                <div
                  key={training.id}
                  className="flex items-center justify-between rounded-lg border border-neutral-100 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-100 text-small font-medium text-neutral-600">
                      {index + 1}
                    </span>
                    <span className="text-body font-medium text-navy-900">
                      {training.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-small text-neutral-500">
                    <span>{training.views.toLocaleString()} views</span>
                    <span className="text-green-600">
                      {training.completions.toLocaleString()} completed
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
