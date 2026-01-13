"use client";

import { useState } from "react";
import { Camera, Mail, Shield } from "lucide-react";
import { Avatar } from "@/components/ui";
import { cn } from "@/utils/cn";

type ProfileHeaderProps = {
  name: string;
  email: string;
  avatarUrl?: string;
  role: "admin" | "author" | "reviewer" | "viewer";
  onAvatarChange?: (file: File) => Promise<void>;
  className?: string;
};

const roleLabels = {
  admin: "Administrator",
  author: "Author",
  reviewer: "Reviewer",
  viewer: "Viewer",
};

const roleColors = {
  admin: "bg-purple-100 text-purple-700",
  author: "bg-blue-100 text-blue-700",
  reviewer: "bg-amber-100 text-amber-700",
  viewer: "bg-neutral-100 text-neutral-700",
};

export function ProfileHeader({
  name,
  email,
  avatarUrl,
  role,
  onAvatarChange,
  className,
}: ProfileHeaderProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onAvatarChange) return;

    try {
      setIsUploading(true);
      await onAvatarChange(file);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={cn("flex flex-col items-center sm:flex-row sm:items-start gap-6", className)}>
      <div className="relative">
        <Avatar src={avatarUrl} name={name} size="xl" />
        {onAvatarChange && (
          <label
            className={cn(
              "absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105",
              isUploading && "opacity-50 cursor-not-allowed"
            )}
          >
            <Camera className="h-4 w-4" />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={isUploading}
              className="hidden"
            />
          </label>
        )}
      </div>

      <div className="text-center sm:text-left">
        <h1 className="text-h1 text-navy-900">{name}</h1>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center justify-center gap-1.5 text-body text-neutral-500 sm:justify-start">
            <Mail className="h-4 w-4" />
            <span>{email}</span>
          </div>
          <span className="hidden sm:inline text-neutral-300">•</span>
          <div className="flex items-center justify-center gap-1.5 sm:justify-start">
            <Shield className="h-4 w-4 text-neutral-500" />
            <span className={cn("rounded-full px-2.5 py-0.5 text-small font-medium", roleColors[role])}>
              {roleLabels[role]}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
