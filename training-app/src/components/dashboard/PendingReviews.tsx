"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Training } from "@/types";
import { ReviewCard } from "./ReviewCard";

type PendingReviewsProps = {
  trainings: Training[];
  isLoading?: boolean;
};

export function PendingReviews({ trainings, isLoading }: PendingReviewsProps) {
  if (isLoading) {
    return (
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-h3 text-navy-900">Pending Reviews</h2>
        </div>
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-md border-l-4 border-amber-400 bg-white p-4 shadow-subtle"
            >
              <div className="h-5 w-48 rounded bg-neutral-200" />
              <div className="mt-2 h-4 w-64 rounded bg-neutral-200" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (trainings.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-h3 text-navy-900">
          Pending Reviews
          <span className="ml-2 inline-flex items-center justify-center rounded-full bg-amber-100 px-2 py-0.5 text-small font-medium text-amber-700">
            {trainings.length}
          </span>
        </h2>
        <Link
          href="/trainings?status=in_review"
          className="flex items-center gap-1 text-small font-medium text-primary hover:text-primary-hover"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {trainings.map((training) => (
          <ReviewCard key={training.id} training={training} />
        ))}
      </div>
    </div>
  );
}
