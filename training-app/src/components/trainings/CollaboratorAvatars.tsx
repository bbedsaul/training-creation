"use client";

import { Collaborator } from "@/types";
import { Avatar } from "@/components/ui";
import { cn } from "@/utils/cn";

type CollaboratorAvatarsProps = {
  collaborators?: Collaborator[];
  max?: number;
  className?: string;
};

export function CollaboratorAvatars({
  collaborators = [],
  max = 3,
  className,
}: CollaboratorAvatarsProps) {
  if (collaborators.length === 0) {
    return null;
  }

  const visible = collaborators.slice(0, max);
  const remaining = collaborators.length - max;

  return (
    <div className={cn("flex -space-x-2", className)}>
      {visible.map((collaborator) => (
        <Avatar
          key={collaborator.id}
          src={collaborator.user?.avatar_url}
          name={collaborator.user?.name || "User"}
          size="sm"
          className="ring-2 ring-white"
        />
      ))}
      {remaining > 0 && (
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-200 text-caption font-medium text-neutral-600 ring-2 ring-white">
          +{remaining}
        </div>
      )}
    </div>
  );
}
