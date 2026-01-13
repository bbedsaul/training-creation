"use client";

import { User } from "@/types";

type WelcomeSectionProps = {
  user: User | null;
};

export function WelcomeSection({ user }: WelcomeSectionProps) {
  const firstName = user?.name?.split(" ")[0];
  const greeting = getGreeting();

  return (
    <div className="mb-6">
      <h1 className="text-h1 text-navy-900">
        {greeting}
        {firstName ? `, ${firstName}` : ""}
      </h1>
      <p className="mt-1 text-body text-neutral-700">
        Here&apos;s what&apos;s happening with your trainings.
      </p>
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
