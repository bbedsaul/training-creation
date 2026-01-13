"use client";

import { useAuth } from "@/providers/AuthProvider";
import { Container } from "@/components/layout";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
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
      <div className="mb-6">
        <h1 className="text-h1 text-navy-900">
          Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}
        </h1>
        <p className="mt-1 text-body text-neutral-700">
          Here&apos;s what&apos;s happening with your trainings.
        </p>
      </div>

      {/* Stats placeholder */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: "Total Trainings", value: "0" },
          { label: "Published", value: "0" },
          { label: "In Review", value: "0" },
          { label: "Drafts", value: "0" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-md bg-white p-4 shadow-subtle"
          >
            <p className="text-caption text-neutral-400">{stat.label}</p>
            <p className="mt-1 text-h2 text-navy-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick actions placeholder */}
      <div className="mb-8">
        <h2 className="mb-4 text-h3 text-navy-900">Quick Actions</h2>
        <div className="flex gap-3">
          <button className="rounded-sm bg-primary px-4 py-2 text-body font-medium text-white shadow-primary-button transition-all hover:bg-primary-hover">
            New Training
          </button>
          <button className="rounded-sm bg-accent px-4 py-2 text-body font-medium text-white shadow-accent-button transition-all hover:bg-accent-hover">
            AI Generate
          </button>
        </div>
      </div>

      {/* Recent trainings placeholder */}
      <div>
        <h2 className="mb-4 text-h3 text-navy-900">Recent Trainings</h2>
        <div className="rounded-md border border-neutral-200 bg-white p-8 text-center">
          <p className="text-body text-neutral-400">
            No trainings yet. Create your first training to get started.
          </p>
        </div>
      </div>
    </Container>
  );
}
