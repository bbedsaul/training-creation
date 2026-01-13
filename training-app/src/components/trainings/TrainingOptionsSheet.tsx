"use client";

import { useRouter } from "next/navigation";
import { Edit, Copy, Trash2, Archive, Eye, Send } from "lucide-react";
import { Training } from "@/types";
import { BottomSheet, SheetActions } from "@/components/ui";

type TrainingOptionsSheetProps = {
  training: Training | null;
  isOpen: boolean;
  onClose: () => void;
  onDelete: (training: Training) => void;
  onClone: (training: Training) => void;
};

export function TrainingOptionsSheet({
  training,
  isOpen,
  onClose,
  onDelete,
  onClone,
}: TrainingOptionsSheetProps) {
  const router = useRouter();

  if (!training) return null;

  const actions = [
    {
      label: "Edit",
      icon: <Edit className="h-5 w-5" />,
      onClick: () => {
        router.push(`/trainings/${training.id}/edit`);
        onClose();
      },
    },
    {
      label: "Preview",
      icon: <Eye className="h-5 w-5" />,
      onClick: () => {
        router.push(`/trainings/${training.id}/preview`);
        onClose();
      },
    },
    {
      label: "Duplicate",
      icon: <Copy className="h-5 w-5" />,
      onClick: () => {
        onClone(training);
        onClose();
      },
    },
    ...(training.status === "draft"
      ? [
          {
            label: "Submit for Review",
            icon: <Send className="h-5 w-5" />,
            onClick: () => {
              // Handle submit for review
              onClose();
            },
          },
        ]
      : []),
    ...(training.status === "published"
      ? [
          {
            label: "Archive",
            icon: <Archive className="h-5 w-5" />,
            onClick: () => {
              // Handle archive
              onClose();
            },
          },
        ]
      : []),
    {
      label: "Delete",
      icon: <Trash2 className="h-5 w-5" />,
      variant: "danger" as const,
      onClick: () => {
        onDelete(training);
        onClose();
      },
    },
  ];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title={training.title}>
      <SheetActions actions={actions} />
    </BottomSheet>
  );
}
