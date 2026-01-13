"use client";

import { Video, FileText, Headphones, Code, ClipboardCheck } from "lucide-react";
import { TaskType } from "@/types";
import { cn } from "@/utils/cn";

type TaskIconProps = {
  type: TaskType;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const iconMap: Record<TaskType, React.ElementType> = {
  video: Video,
  document: FileText,
  audio: Headphones,
  embed: Code,
  assessment: ClipboardCheck,
};

const sizeMap = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

const colorMap: Record<TaskType, string> = {
  video: "text-blue-500",
  document: "text-green-500",
  audio: "text-purple-500",
  embed: "text-orange-500",
  assessment: "text-pink-500",
};

export function TaskIcon({ type, size = "md", className }: TaskIconProps) {
  const Icon = iconMap[type];
  return (
    <Icon className={cn(sizeMap[size], colorMap[type], className)} />
  );
}

export function TaskTypeLabel({ type }: { type: TaskType }) {
  const labels: Record<TaskType, string> = {
    video: "Video",
    document: "Document",
    audio: "Audio",
    embed: "Embed",
    assessment: "Assessment",
  };
  return <span>{labels[type]}</span>;
}
