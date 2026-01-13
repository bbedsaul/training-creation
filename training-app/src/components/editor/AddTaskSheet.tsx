"use client";

import { TaskType } from "@/types";
import { BottomSheet } from "@/components/ui";
import { TaskTypeCard } from "./TaskTypeCard";

type TaskTypeOption = {
  type: TaskType;
  title: string;
  description: string;
};

const taskTypes: TaskTypeOption[] = [
  {
    type: "video",
    title: "Video",
    description: "Add a video from YouTube, Vimeo, or other sources",
  },
  {
    type: "document",
    title: "Document",
    description: "Create rich text content with formatting",
  },
  {
    type: "audio",
    title: "Audio",
    description: "Add audio content or podcasts",
  },
  {
    type: "embed",
    title: "Embed",
    description: "Embed external content like slides or iframes",
  },
  {
    type: "assessment",
    title: "Assessment",
    description: "Create a quiz or test with questions",
  },
];

type AddTaskSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (type: TaskType) => void;
  stickyTitle?: string;
};

export function AddTaskSheet({
  isOpen,
  onClose,
  onSelect,
  stickyTitle,
}: AddTaskSheetProps) {
  const handleSelect = (type: TaskType) => {
    onSelect(type);
    onClose();
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Add Task">
      {stickyTitle && (
        <p className="mb-4 px-4 text-small text-neutral-500">
          Adding to: <span className="font-medium text-navy-900">{stickyTitle}</span>
        </p>
      )}
      <div className="space-y-2 p-4">
        {taskTypes.map((taskType) => (
          <TaskTypeCard
            key={taskType.type}
            type={taskType.type}
            title={taskType.title}
            description={taskType.description}
            onClick={() => handleSelect(taskType.type)}
          />
        ))}
      </div>
    </BottomSheet>
  );
}
