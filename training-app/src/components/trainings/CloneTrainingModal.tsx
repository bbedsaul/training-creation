"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { Training } from "@/types";
import {
  Modal,
  ModalHeader,
  ModalContent,
  ModalFooter,
  Button,
  Input,
} from "@/components/ui";

type CloneTrainingModalProps = {
  training: Training | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (training: Training, newTitle: string) => Promise<void>;
};

export function CloneTrainingModal({
  training,
  isOpen,
  onClose,
  onConfirm,
}: CloneTrainingModalProps) {
  const [newTitle, setNewTitle] = useState("");
  const [isCloning, setIsCloning] = useState(false);

  if (!training) return null;

  const defaultTitle = `${training.title} (Copy)`;

  const handleConfirm = async () => {
    try {
      setIsCloning(true);
      await onConfirm(training, newTitle || defaultTitle);
      onClose();
      setNewTitle("");
    } catch {
      // Error handling would go here
    } finally {
      setIsCloning(false);
    }
  };

  const handleClose = () => {
    onClose();
    setNewTitle("");
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="sm">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Copy className="h-5 w-5 text-primary" />
          </div>
          <span>Duplicate Training</span>
        </div>
      </ModalHeader>
      <ModalContent>
        <p className="mb-4 text-body text-neutral-700">
          Create a copy of{" "}
          <span className="font-medium text-navy-900">{training.title}</span>.
          The duplicate will be saved as a draft.
        </p>
        <Input
          label="New title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder={defaultTitle}
        />
      </ModalContent>
      <ModalFooter>
        <Button variant="secondary" onClick={handleClose} disabled={isCloning}>
          Cancel
        </Button>
        <Button onClick={handleConfirm} isLoading={isCloning}>
          Duplicate
        </Button>
      </ModalFooter>
    </Modal>
  );
}
