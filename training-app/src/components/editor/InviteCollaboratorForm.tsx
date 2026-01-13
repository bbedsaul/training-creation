"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Input, Select, Button, FormGroup } from "@/components/ui";
import { CollaboratorRole } from "./CollaboratorItem";

type InviteCollaboratorFormProps = {
  onInvite: (email: string, role: CollaboratorRole) => Promise<void>;
  onCancel: () => void;
};

export function InviteCollaboratorForm({
  onInvite,
  onCancel,
}: InviteCollaboratorFormProps) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<CollaboratorRole>("editor");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    try {
      setIsSubmitting(true);
      await onInvite(email.trim(), role);
      setEmail("");
      setRole("editor");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send invitation");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormGroup>
        <Input
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="colleague@company.com"
          error={error ?? undefined}
          autoFocus
        />
      </FormGroup>

      <FormGroup>
        <Select
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value as CollaboratorRole)}
          options={[
            { value: "viewer", label: "Viewer - Can view only" },
            { value: "editor", label: "Editor - Can edit content" },
            { value: "admin", label: "Admin - Full access" },
          ]}
        />
      </FormGroup>

      <div className="rounded-md bg-blue-50 p-3">
        <p className="text-small text-blue-800">
          An invitation email will be sent. They&apos;ll need to accept to gain access.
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
          <UserPlus className="mr-2 h-4 w-4" />
          Send Invitation
        </Button>
      </div>
    </form>
  );
}
