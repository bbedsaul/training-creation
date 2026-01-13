"use client";

import { Task } from "@/types";
import { Modal, ModalHeader, ModalContent, ModalFooter, Button } from "@/components/ui";
import { TaskIcon, TaskTypeLabel } from "./TaskIcon";

type TaskEditorModalProps = {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updates: Partial<Task>) => Promise<void>;
  children: React.ReactNode;
};

export function TaskEditorModal({
  task,
  isOpen,
  onClose,
  onSave,
  children,
}: TaskEditorModalProps) {
  if (!task) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-100">
            <TaskIcon type={task.type} size="lg" />
          </div>
          <div>
            <span className="text-h3">{task.title}</span>
            <p className="text-small text-neutral-500">
              <TaskTypeLabel type={task.type} />
            </p>
          </div>
        </div>
      </ModalHeader>
      <ModalContent className="max-h-[60vh] overflow-y-auto">
        {children}
      </ModalContent>
      <ModalFooter>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={() => onSave({})}>
          Save Changes
        </Button>
      </ModalFooter>
    </Modal>
  );
}
