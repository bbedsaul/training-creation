"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Training } from "@/types";
import { Modal, ModalHeader, ModalContent, ModalFooter, Button } from "@/components/ui";

type DeleteConfirmModalProps = {
  training: Training | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (training: Training) => Promise<void>;
};

export function DeleteConfirmModal({
  training,
  isOpen,
  onClose,
  onConfirm,
}: DeleteConfirmModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!training) return null;

  const handleConfirm = async () => {
    try {
      setIsDeleting(true);
      await onConfirm(training);
      onClose();
    } catch {
      // Error handling would go here
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </div>
          <span>Delete Training</span>
        </div>
      </ModalHeader>
      <ModalContent>
        <p className="text-body text-neutral-700">
          Are you sure you want to delete{" "}
          <span className="font-medium text-navy-900">{training.title}</span>?
          This action cannot be undone.
        </p>
        {training.status === "published" && (
          <p className="mt-2 text-small text-amber-600">
            Warning: This training is currently published. Deleting it will make it
            unavailable to learners.
          </p>
        )}
      </ModalContent>
      <ModalFooter>
        <Button variant="secondary" onClick={onClose} disabled={isDeleting}>
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={handleConfirm}
          isLoading={isDeleting}
        >
          Delete
        </Button>
      </ModalFooter>
    </Modal>
  );
}
