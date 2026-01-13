"use client";

import { useState } from "react";
import { Link } from "lucide-react";
import {
  Modal,
  ModalHeader,
  ModalContent,
  ModalFooter,
  Button,
  Input,
} from "@/components/ui";

type AddURLModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (url: string, name: string) => Promise<void>;
};

export function AddURLModal({ isOpen, onClose, onAdd }: AddURLModalProps) {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!url.trim()) {
      setError("URL is required");
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch {
      setError("Please enter a valid URL");
      return;
    }

    try {
      setIsSubmitting(true);
      await onAdd(url.trim(), name.trim() || url.trim());
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add URL");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setUrl("");
    setName("");
    setError(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
            <Link className="h-5 w-5 text-purple-600" />
          </div>
          <span className="text-h3">Add URL</span>
        </div>
      </ModalHeader>

      <form onSubmit={handleSubmit}>
        <ModalContent>
          <div className="space-y-4">
            <Input
              label="URL"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/article"
              error={error ?? undefined}
              autoFocus
            />
            <Input
              label="Name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Give this source a name"
              hint="If left blank, the URL will be used as the name"
            />
            <div className="rounded-md bg-blue-50 p-3">
              <p className="text-small text-blue-800">
                We&apos;ll fetch and process the content from this URL. This may take a few moments.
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
            <Link className="mr-2 h-4 w-4" />
            Add URL
          </Button>
        </ModalFooter>
      </form>
    </Modal>
  );
}
