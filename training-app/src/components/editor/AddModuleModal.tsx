"use client";

import { useState } from "react";
import { FolderPlus } from "lucide-react";
import {
  Modal,
  ModalHeader,
  ModalContent,
  ModalFooter,
  Button,
  Input,
  Textarea,
} from "@/components/ui";

type AddModuleModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string) => Promise<void>;
};

export function AddModuleModal({ isOpen, onClose, onAdd }: AddModuleModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      setIsSubmitting(true);
      await onAdd(title.trim(), description.trim());
      handleClose();
    } catch {
      // Error handling would go here
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTitle("");
    setDescription("");
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="sm">
      <form onSubmit={handleSubmit}>
        <ModalHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <FolderPlus className="h-5 w-5 text-primary" />
            </div>
            <span>Add Module</span>
          </div>
        </ModalHeader>
        <ModalContent>
          <div className="space-y-4">
            <Input
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Introduction to Safety"
              required
            />
            <Textarea
              label="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of this module..."
              rows={3}
            />
          </div>
        </ModalContent>
        <ModalFooter>
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} disabled={!title.trim()}>
            Add Module
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}
