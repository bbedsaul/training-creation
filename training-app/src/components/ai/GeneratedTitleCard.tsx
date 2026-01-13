"use client";

import { useState } from "react";
import { Pencil, Check, X } from "lucide-react";
import { Card, Input, Textarea, Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type GeneratedTitleCardProps = {
  title: string;
  description: string;
  onTitleChange: (title: string) => void;
  onDescriptionChange: (description: string) => void;
  className?: string;
};

export function GeneratedTitleCard({
  title,
  description,
  onTitleChange,
  onDescriptionChange,
  className,
}: GeneratedTitleCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editDescription, setEditDescription] = useState(description);

  const handleSave = () => {
    onTitleChange(editTitle);
    onDescriptionChange(editDescription);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(title);
    setEditDescription(description);
    setIsEditing(false);
  };

  return (
    <Card className={cn("p-6", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="mb-2 text-caption font-medium uppercase tracking-wide text-primary">
            Training Title
          </p>
          {isEditing ? (
            <div className="space-y-4">
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Training title"
                autoFocus
              />
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Training description"
                rows={3}
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSave}>
                  <Check className="mr-1 h-4 w-4" />
                  Save
                </Button>
                <Button variant="ghost" size="sm" onClick={handleCancel}>
                  <X className="mr-1 h-4 w-4" />
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-h2 text-navy-900">{title}</h2>
              <p className="mt-2 text-body text-neutral-600">{description}</p>
            </>
          )}
        </div>
        {!isEditing && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(true)}
            className="shrink-0"
          >
            <Pencil className="h-4 w-4" />
          </Button>
        )}
      </div>
    </Card>
  );
}
