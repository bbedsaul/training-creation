"use client";

import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Training } from "@/types";
import { TrainingCard } from "./TrainingCard";
import { EmptyState, Button } from "@/components/ui";

type RecentTrainingsProps = {
  trainings: Training[];
  isLoading?: boolean;
};

export function RecentTrainings({ trainings, isLoading }: RecentTrainingsProps) {
  if (isLoading) {
    return (
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-h3 text-navy-900">Recent Trainings</h2>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-md bg-white p-4 shadow-subtle"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="h-5 w-48 rounded bg-neutral-200" />
                  <div className="mt-2 h-4 w-32 rounded bg-neutral-200" />
                </div>
                <div className="h-6 w-16 rounded-full bg-neutral-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-h3 text-navy-900">Recent Trainings</h2>
        {trainings.length > 0 && (
          <Link
            href="/trainings"
            className="flex items-center gap-1 text-small font-medium text-primary hover:text-primary-hover"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      {trainings.length === 0 ? (
        <EmptyState
          title="No trainings yet"
          description="Create your first training to get started."
          action={
            <Link href="/trainings/new">
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Create Training
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {trainings.map((training) => (
            <TrainingCard key={training.id} training={training} />
          ))}
        </div>
      )}
    </div>
  );
}
