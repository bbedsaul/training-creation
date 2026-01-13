"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Upload, Archive } from "lucide-react";
import { Training, TrainingStatus } from "@/types";
import { Modal, ModalHeader, ModalContent, ModalFooter, Button, Textarea } from "@/components/ui";
import { WorkflowStepper } from "./WorkflowStepper";
import { SubmitForReviewForm } from "./SubmitForReviewForm";

type WorkflowModalProps = {
  training: Training;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (status: TrainingStatus, message?: string) => Promise<void>;
};

type WorkflowView = "overview" | "submit" | "approve" | "reject" | "publish" | "archive";

export function WorkflowModal({
  training,
  isOpen,
  onClose,
  onStatusChange,
}: WorkflowModalProps) {
  const [view, setView] = useState<WorkflowView>("overview");
  const [rejectReason, setRejectReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleStatusChange = async (status: TrainingStatus, message?: string) => {
    try {
      setIsLoading(true);
      await onStatusChange(status, message);
      setView("overview");
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setView("overview");
    setRejectReason("");
    onClose();
  };

  const canSubmitForReview = training.status === "draft";
  const canApprove = training.status === "in_review";
  const canReject = training.status === "in_review";
  const canPublish = training.status === "approved";
  const canArchive = training.status === "published";

  const renderContent = () => {
    switch (view) {
      case "submit":
        return (
          <SubmitForReviewForm
            onSubmit={(message) => handleStatusChange("in_review", message)}
            onCancel={() => setView("overview")}
          />
        );

      case "approve":
        return (
          <div className="space-y-4">
            <p className="text-body text-neutral-700">
              Approve this training to make it ready for publishing.
            </p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setView("overview")}>
                Cancel
              </Button>
              <Button
                onClick={() => handleStatusChange("approved")}
                isLoading={isLoading}
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Approve
              </Button>
            </div>
          </div>
        );

      case "reject":
        return (
          <div className="space-y-4">
            <Textarea
              label="Reason for rejection"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Explain what needs to be changed..."
              rows={4}
              required
            />
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setView("overview")}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => handleStatusChange("draft", rejectReason)}
                isLoading={isLoading}
                disabled={!rejectReason.trim()}
              >
                <XCircle className="mr-2 h-4 w-4" />
                Reject
              </Button>
            </div>
          </div>
        );

      case "publish":
        return (
          <div className="space-y-4">
            <p className="text-body text-neutral-700">
              Publishing will make this training available to all learners.
            </p>
            <div className="rounded-md bg-green-50 p-3">
              <p className="text-small text-green-800">
                A version snapshot will be created automatically.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setView("overview")}>
                Cancel
              </Button>
              <Button
                onClick={() => handleStatusChange("published")}
                isLoading={isLoading}
              >
                <Upload className="mr-2 h-4 w-4" />
                Publish
              </Button>
            </div>
          </div>
        );

      case "archive":
        return (
          <div className="space-y-4">
            <p className="text-body text-neutral-700">
              Archiving will remove this training from the learner catalog but preserve all data.
            </p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={() => setView("overview")}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => handleStatusChange("archived")}
                isLoading={isLoading}
              >
                <Archive className="mr-2 h-4 w-4" />
                Archive
              </Button>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <WorkflowStepper currentStatus={training.status} />

            <div className="space-y-2">
              {canSubmitForReview && (
                <Button fullWidth onClick={() => setView("submit")}>
                  Submit for Review
                </Button>
              )}
              {canApprove && (
                <Button fullWidth onClick={() => setView("approve")}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve
                </Button>
              )}
              {canReject && (
                <Button fullWidth variant="danger" onClick={() => setView("reject")}>
                  <XCircle className="mr-2 h-4 w-4" />
                  Request Changes
                </Button>
              )}
              {canPublish && (
                <Button fullWidth onClick={() => setView("publish")}>
                  <Upload className="mr-2 h-4 w-4" />
                  Publish
                </Button>
              )}
              {canArchive && (
                <Button fullWidth variant="secondary" onClick={() => setView("archive")}>
                  <Archive className="mr-2 h-4 w-4" />
                  Archive
                </Button>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md">
      <ModalHeader>
        {view === "overview" ? "Workflow Status" : view === "submit" ? "Submit for Review" : view === "approve" ? "Approve Training" : view === "reject" ? "Request Changes" : view === "publish" ? "Publish Training" : "Archive Training"}
      </ModalHeader>
      <ModalContent>{renderContent()}</ModalContent>
      {view === "overview" && (
        <ModalFooter>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </ModalFooter>
      )}
    </Modal>
  );
}
