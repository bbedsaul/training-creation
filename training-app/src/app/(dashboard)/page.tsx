"use client";

import { useAuth } from "@/providers/AuthProvider";
import { useDashboardData } from "@/hooks";
import { Container } from "@/components/layout";
import {
  WelcomeSection,
  StatsGrid,
  QuickActions,
  RecentTrainings,
  PendingReviews,
} from "@/components/dashboard";

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { stats, recentTrainings, pendingReviews, isLoading: dataLoading } =
    useDashboardData();

  const isLoading = authLoading || dataLoading;

  if (authLoading) {
    return (
      <Container className="py-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 rounded bg-neutral-200" />
          <div className="h-4 w-64 rounded bg-neutral-200" />
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-6">
      <WelcomeSection user={user} />
      <StatsGrid stats={stats} isLoading={isLoading} />
      <QuickActions />
      <PendingReviews trainings={pendingReviews} isLoading={isLoading} />
      <RecentTrainings trainings={recentTrainings} isLoading={isLoading} />
    </Container>
  );
}
