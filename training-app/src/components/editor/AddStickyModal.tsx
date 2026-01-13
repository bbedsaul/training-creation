"use client";

import { useState } from "react";
import { StickyNote } from "lucide-react";
import {
  Modal,
  ModalHeader,
  ModalContent,
  ModalFooter,
  Button,
  Input,
  Textarea,
} from "@/components/ui";

type AddStickyModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string) => Promise<void>;
  moduleTitle?: string;
};

export function AddStickyModal({
  isOpen,
  onClose,
  onAdd,
  moduleTitle,
}: AddStickyModalProps) {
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
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
              <StickyNote className="h-5 w-5 text-amber-600" />
            </div>
            <span>Add Sticky</span>
          </div>
        </ModalHeader>
        <ModalContent>
          {moduleTitle && (
            <p className="mb-4 text-small text-neutral-500">
              Adding to: <span className="font-medium text-navy-900">{moduleTitle}</span>
            </p>
          )}
          <div className="space-y-4">
            <Input
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Key Concepts"
              required
            />
            <Textarea
              label="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of this sticky..."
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
            Add Sticky
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}
