"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Check, BookOpen } from "lucide-react";
import { Card, Input, Textarea, Button } from "@/components/ui";
import { GeneratedModule, GeneratedSticky, GeneratedTask } from "./AIForm";
import { ModuleActions } from "./ModuleActions";
import { cn } from "@/utils/cn";

type GeneratedModuleCardProps = {
  module: GeneratedModule;
  isAccepted: boolean;
  onEdit: (updates: Partial<GeneratedModule>) => void;
  onAccept: () => void;
  onRegenerate: () => void;
  className?: string;
};

export function GeneratedModuleCard({
  module,
  isAccepted,
  onEdit,
  onAccept,
  onRegenerate,
  className,
}: GeneratedModuleCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(module.title);
  const [editDescription, setEditDescription] = useState(module.description);

  const handleSave = () => {
    onEdit({ title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(module.title);
    setEditDescription(module.description);
    setIsEditing(false);
  };

  const totalTasks = module.stickies.reduce(
    (acc, sticky) => acc + sticky.tasks.length,
    0
  );

  return (
    <Card
      className={cn(
        "overflow-hidden transition-colors",
        isAccepted && "border-green-200 bg-green-50/30",
        className
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "flex items-center justify-between p-4",
          !isEditing && "cursor-pointer hover:bg-neutral-50"
        )}
        onClick={!isEditing ? () => setIsExpanded(!isExpanded) : undefined}
      >
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg",
              isAccepted
                ? "bg-green-100 text-green-600"
                : "bg-primary/10 text-primary"
            )}
          >
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-small font-medium text-neutral-500">
                Module {module.order}
              </span>
              {isAccepted && (
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-caption font-medium text-green-700">
                  Accepted
                </span>
              )}
            </div>
            {isEditing ? (
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="mt-1"
                autoFocus
              />
            ) : (
              <h3 className="text-body font-semibold text-navy-900">
                {module.title}
              </h3>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-small text-neutral-500">
            {module.stickies.length} sections, {totalTasks} tasks
          </span>
          {!isEditing &&
            (isExpanded ? (
              <ChevronUp className="h-5 w-5 text-neutral-400" />
            ) : (
              <ChevronDown className="h-5 w-5 text-neutral-400" />
            ))}
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="border-t border-neutral-100 p-4">
          {isEditing ? (
            <div className="space-y-4">
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Module description"
                rows={2}
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSave}>
                  <Check className="mr-1 h-4 w-4" />
                  Save
                </Button>
                <Button variant="ghost" size="sm" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <p className="mb-4 text-body text-neutral-600">
                {module.description}
              </p>

              {/* Stickies/Sections */}
              <div className="space-y-3">
                {module.stickies.map((sticky) => (
                  <StickyPreview key={sticky.id} sticky={sticky} />
                ))}
              </div>

              {/* Actions */}
              <ModuleActions
                isAccepted={isAccepted}
                onEdit={() => setIsEditing(true)}
                onAccept={onAccept}
                onRegenerate={onRegenerate}
                className="mt-4"
              />
            </>
          )}
        </div>
      )}
    </Card>
  );
}

function StickyPreview({ sticky }: { sticky: GeneratedSticky }) {
  return (
    <div className="rounded-lg bg-neutral-50 p-3">
      <h4 className="text-small font-medium text-navy-900">{sticky.title}</h4>
      <ul className="mt-2 space-y-1">
        {sticky.tasks.map((task) => (
          <TaskPreview key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}

function TaskPreview({ task }: { task: GeneratedTask }) {
  return (
    <li className="flex items-center gap-2 text-caption text-neutral-600">
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          task.type === "video"
            ? "bg-blue-500"
            : task.type === "document"
            ? "bg-purple-500"
            : task.type === "assessment"
            ? "bg-amber-500"
            : "bg-neutral-400"
        )}
      />
      {task.title}
      <span className="text-neutral-400">({task.type})</span>
    </li>
  );
}
