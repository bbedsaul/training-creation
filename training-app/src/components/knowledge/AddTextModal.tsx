"use client";

import { useState } from "react";
import { FileText } from "lucide-react";
import {
  Modal,
  ModalHeader,
  ModalContent,
  ModalFooter,
  Button,
  Input,
  Textarea,
} from "@/components/ui";

type AddTextModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, content: string) => Promise<void>;
};

export function AddTextModal({ isOpen, onClose, onAdd }: AddTextModalProps) {
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    if (!content.trim()) {
      setError("Content is required");
      return;
    }

    try {
      setIsSubmitting(true);
      await onAdd(name.trim(), content.trim());
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add text");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setName("");
    setContent("");
    setError(null);
    onClose();
  };

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
            <FileText className="h-5 w-5 text-green-600" />
          </div>
          <span className="text-h3">Add Text Content</span>
        </div>
      </ModalHeader>

      <form onSubmit={handleSubmit}>
        <ModalContent>
          <div className="space-y-4">
            <Input
              label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Company Safety Policy"
              error={!name.trim() && error ? error : undefined}
              autoFocus
            />
            <div>
              <Textarea
                label="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste or type your content here..."
                rows={12}
                error={!content.trim() && error ? error : undefined}
              />
              <p className="mt-1 text-small text-neutral-500">
                {wordCount.toLocaleString()} words
              </p>
            </div>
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
          <Button type="submit" isLoading={isSubmitting}>
            <FileText className="mr-2 h-4 w-4" />
            Add Text
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}
