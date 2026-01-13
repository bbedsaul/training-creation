"use client";

import { FileText, Link, File, FileImage, FileVideo, FileAudio } from "lucide-react";
import { cn } from "@/utils/cn";

export type SourceType = "document" | "url" | "text" | "image" | "video" | "audio";

type SourceTypeIconProps = {
  type: SourceType;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const iconMap = {
  document: FileText,
  url: Link,
  text: File,
  image: FileImage,
  video: FileVideo,
  audio: FileAudio,
};

const colorMap = {
  document: "text-blue-600 bg-blue-100",
  url: "text-purple-600 bg-purple-100",
  text: "text-green-600 bg-green-100",
  image: "text-pink-600 bg-pink-100",
  video: "text-red-600 bg-red-100",
  audio: "text-amber-600 bg-amber-100",
};

const sizeMap = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

const iconSizeMap = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

export function SourceTypeIcon({
  type,
  size = "md",
  className,
}: SourceTypeIconProps) {
  const Icon = iconMap[type] || File;
  const colors = colorMap[type] || "text-neutral-600 bg-neutral-100";

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-lg",
        sizeMap[size],
        colors,
        className
      )}
    >
      <Icon className={iconSizeMap[size]} />
    </div>
  );
}
