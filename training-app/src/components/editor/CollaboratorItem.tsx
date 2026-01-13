"use client";

import { X } from "lucide-react";
import { Avatar, Button, Select } from "@/components/ui";
import { cn } from "@/utils/cn";

export type CollaboratorRole = "viewer" | "editor" | "admin";

export type Collaborator = {
  id: string;
  user_id: string;
  name: string;
  email: string;
  avatar_url?: string;
  role: CollaboratorRole;
  invited_at: string;
  accepted_at?: string;
};

type CollaboratorItemProps = {
  collaborator: Collaborator;
  isOwner?: boolean;
  canManage?: boolean;
  onRoleChange?: (role: CollaboratorRole) => void;
  onRemove?: () => void;
  className?: string;
};

const roleOptions = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
];

export function CollaboratorItem({
  collaborator,
  isOwner,
  canManage,
  onRoleChange,
  onRemove,
  className,
}: CollaboratorItemProps) {
  const isPending = !collaborator.accepted_at;

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-md border border-neutral-200 p-3",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar
          src={collaborator.avatar_url}
          name={collaborator.name}
          size="md"
        />
        <div>
          <div className="flex items-center gap-2">
            <p className="text-body font-medium text-navy-900">
              {collaborator.name}
            </p>
            {isOwner && (
              <span className="rounded-full bg-primary px-2 py-0.5 text-caption text-white">
                Owner
              </span>
            )}
            {isPending && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-caption text-amber-800">
                Pending
              </span>
            )}
          </div>
          <p className="text-small text-neutral-500">{collaborator.email}</p>
        </div>
      </div>

      {!isOwner && canManage && (
        <div className="flex items-center gap-2">
          <Select
            value={collaborator.role}
            onChange={(e) => onRoleChange?.(e.target.value as CollaboratorRole)}
            options={roleOptions}
            className="w-28"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={onRemove}
            className="text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {!isOwner && !canManage && (
        <span className="text-small text-neutral-500 capitalize">
          {collaborator.role}
        </span>
      )}
    </div>
  );
}
