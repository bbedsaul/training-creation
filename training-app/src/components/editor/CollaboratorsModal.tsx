"use client";

import { useState, useEffect } from "react";
import { Users, Plus } from "lucide-react";
import { Training } from "@/types";
import { Modal, ModalHeader, ModalContent, ModalFooter, Button, EmptyState, Spinner } from "@/components/ui";
import { CollaboratorItem, Collaborator, CollaboratorRole } from "./CollaboratorItem";
import { InviteCollaboratorForm } from "./InviteCollaboratorForm";
import { createClient } from "@/lib/supabase/client";

type CollaboratorsModalProps = {
  training: Training;
  isOpen: boolean;
  onClose: () => void;
};

export function CollaboratorsModal({
  training,
  isOpen,
  onClose,
}: CollaboratorsModalProps) {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const supabase = createClient();

      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      setCurrentUserId(user?.id ?? null);

      // Fetch collaborators
      try {
        setIsLoading(true);

        const { data, error } = await supabase
          .from("training_collaborators")
          .select("*, user:users(id, name, email, avatar_url)")
          .eq("training_id", training.id)
          .order("invited_at", { ascending: true });

        if (error) throw error;

        const formattedCollaborators: Collaborator[] = (data || []).map((item) => ({
          id: item.id,
          user_id: item.user?.id || item.user_id,
          name: item.user?.name || "Unknown",
          email: item.user?.email || item.invited_email,
          avatar_url: item.user?.avatar_url,
          role: item.role as CollaboratorRole,
          invited_at: item.invited_at,
          accepted_at: item.accepted_at,
        }));

        setCollaborators(formattedCollaborators);
      } catch (error) {
        console.error("Failed to fetch collaborators:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isOpen) {
      loadData();
    }
  }, [isOpen, training.id]);

  const refetchCollaborators = async () => {
    try {
      setIsLoading(true);
      const supabase = createClient();

      const { data, error } = await supabase
        .from("training_collaborators")
        .select("*, user:users(id, name, email, avatar_url)")
        .eq("training_id", training.id)
        .order("invited_at", { ascending: true });

      if (error) throw error;

      const formattedCollaborators: Collaborator[] = (data || []).map((item) => ({
        id: item.id,
        user_id: item.user?.id || item.user_id,
        name: item.user?.name || "Unknown",
        email: item.user?.email || item.invited_email,
        avatar_url: item.user?.avatar_url,
        role: item.role as CollaboratorRole,
        invited_at: item.invited_at,
        accepted_at: item.accepted_at,
      }));

      setCollaborators(formattedCollaborators);
    } catch (error) {
      console.error("Failed to fetch collaborators:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInvite = async (email: string, role: CollaboratorRole) => {
    const supabase = createClient();

    // Check if already invited
    const existing = collaborators.find((c) => c.email === email);
    if (existing) {
      throw new Error("This user has already been invited");
    }

    const { error } = await supabase.from("training_collaborators").insert({
      training_id: training.id,
      invited_email: email,
      role,
      invited_at: new Date().toISOString(),
    });

    if (error) throw error;

    await refetchCollaborators();
    setShowInviteForm(false);
  };

  const handleRoleChange = async (collaboratorId: string, role: CollaboratorRole) => {
    const supabase = createClient();

    const { error } = await supabase
      .from("training_collaborators")
      .update({ role })
      .eq("id", collaboratorId);

    if (error) {
      console.error("Failed to update role:", error);
      return;
    }

    setCollaborators((prev) =>
      prev.map((c) => (c.id === collaboratorId ? { ...c, role } : c))
    );
  };

  const handleRemove = async (collaboratorId: string) => {
    const supabase = createClient();

    const { error } = await supabase
      .from("training_collaborators")
      .delete()
      .eq("id", collaboratorId);

    if (error) {
      console.error("Failed to remove collaborator:", error);
      return;
    }

    setCollaborators((prev) => prev.filter((c) => c.id !== collaboratorId));
  };

  const isOwner = training.author?.id === currentUserId;
  const canManage = isOwner || collaborators.find((c) => c.user_id === currentUserId)?.role === "admin";

  const handleClose = () => {
    setShowInviteForm(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Users className="h-5 w-5 text-primary" />
          </div>
          <div>
            <span className="text-h3">Collaborators</span>
            <p className="text-small text-neutral-500">
              {collaborators.length} {collaborators.length === 1 ? "person" : "people"} have access
            </p>
          </div>
        </div>
      </ModalHeader>
      <ModalContent className="max-h-[60vh] overflow-y-auto">
        {showInviteForm ? (
          <InviteCollaboratorForm
            onInvite={handleInvite}
            onCancel={() => setShowInviteForm(false)}
          />
        ) : isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Spinner size="lg" />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Owner */}
            {training.author && (
              <CollaboratorItem
                collaborator={{
                  id: "owner",
                  user_id: training.author.id,
                  name: training.author.name,
                  email: "",
                  avatar_url: training.author.avatar_url ?? undefined,
                  role: "admin",
                  invited_at: training.created_at,
                  accepted_at: training.created_at,
                }}
                isOwner
                canManage={false}
              />
            )}

            {/* Collaborators list */}
            {collaborators.length > 0 ? (
              <div className="space-y-2">
                {collaborators.map((collaborator) => (
                  <CollaboratorItem
                    key={collaborator.id}
                    collaborator={collaborator}
                    canManage={canManage}
                    onRoleChange={(role) => handleRoleChange(collaborator.id, role)}
                    onRemove={() => handleRemove(collaborator.id)}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Users}
                title="No collaborators yet"
                description="Invite team members to collaborate on this training."
              />
            )}
          </div>
        )}
      </ModalContent>
      <ModalFooter>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        {canManage && !showInviteForm && (
          <Button onClick={() => setShowInviteForm(true)}>
            <Plus className="mr-1.5 h-4 w-4" />
            Invite
          </Button>
        )}
      </ModalFooter>
    </Modal>
  );
}
