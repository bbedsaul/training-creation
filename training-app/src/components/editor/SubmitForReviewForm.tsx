"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Textarea, Button, FormGroup } from "@/components/ui";

type SubmitForReviewFormProps = {
  onSubmit: (message: string) => Promise<void>;
  onCancel: () => void;
};

export function SubmitForReviewForm({ onSubmit, onCancel }: SubmitForReviewFormProps) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      await onSubmit(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormGroup>
        <Textarea
          label="Message for reviewer (optional)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Add any notes or context for the reviewer..."
          rows={4}
        />
      </FormGroup>

      <div className="rounded-md bg-amber-50 p-3">
        <p className="text-small text-amber-800">
          Once submitted, the training will be locked for editing until the review is complete.
        </p>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          <Send className="mr-2 h-4 w-4" />
          Submit for Review
        </Button>
      </div>
    </form>
  );
}
