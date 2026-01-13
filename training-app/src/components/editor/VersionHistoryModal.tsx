"use client";

import { useState, useEffect } from "react";
import { History } from "lucide-react";
import { Training, TrainingVersion } from "@/types";
import { Modal, ModalHeader, ModalContent, ModalFooter, Button, EmptyState, Spinner } from "@/components/ui";
import { VersionItem } from "./VersionItem";
import { createClient } from "@/lib/supabase/client";

type VersionHistoryModalProps = {
  training: Training;
  isOpen: boolean;
  onClose: () => void;
  onRestore: (version: TrainingVersion) => Promise<void>;
};

export function VersionHistoryModal({
  training,
  isOpen,
  onClose,
  onRestore,
}: VersionHistoryModalProps) {
  const [versions, setVersions] = useState<TrainingVersion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [restoringId, setRestoringId] = useState<string | null>(null);

  useEffect(() => {
    const loadVersions = async () => {
      try {
        setIsLoading(true);
        const supabase = createClient();

        const { data, error } = await supabase
          .from("training_versions")
          .select("*, creator:users(id, name, avatar_url)")
          .eq("training_id", training.id)
          .order("version", { ascending: false });

        if (error) throw error;
        setVersions((data as TrainingVersion[]) || []);
      } catch (error) {
        console.error("Failed to fetch versions:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (isOpen) {
      loadVersions();
    }
  }, [isOpen, training.id]);

  const handleRestore = async (version: TrainingVersion) => {
    try {
      setRestoringId(version.id);
      await onRestore(version);
      onClose();
    } catch (error) {
      console.error("Failed to restore version:", error);
    } finally {
      setRestoringId(null);
    }
  };

  const handlePreview = (version: TrainingVersion) => {
    // TODO: Implement version preview
    console.log("Preview version:", version);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <History className="h-5 w-5 text-primary" />
          </div>
          <div>
            <span className="text-h3">Version History</span>
            <p className="text-small text-neutral-500">
              Current: v{training.version}
            </p>
          </div>
        </div>
      </ModalHeader>
      <ModalContent className="max-h-[60vh] overflow-y-auto">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Spinner size="lg" />
          </div>
        ) : versions.length === 0 ? (
          <EmptyState
            icon={History}
            title="No version history"
            description="Version snapshots are created when the training is published."
          />
        ) : (
          <div className="space-y-3">
            {versions.map((version) => (
              <VersionItem
                key={version.id}
                version={version}
                isCurrent={version.version === training.version}
                isRestoring={restoringId === version.id}
                onPreview={() => handlePreview(version)}
                onRestore={() => handleRestore(version)}
              />
            ))}
          </div>
        )}
      </ModalContent>
      <ModalFooter>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
}
