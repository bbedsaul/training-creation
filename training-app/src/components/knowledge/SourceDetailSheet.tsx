"use client";

import { ExternalLink, Copy, Trash2, RefreshCw } from "lucide-react";
import { Modal, ModalHeader, ModalContent, ModalFooter, Button } from "@/components/ui";
import { SourceTypeIcon } from "./SourceTypeIcon";
import { KnowledgeSource } from "./KBSourceItem";
import { cn } from "@/utils/cn";

type SourceDetailSheetProps = {
  source: KnowledgeSource | null;
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
  onRetry?: () => void;
  content?: string;
};

export function SourceDetailSheet({
  source,
  isOpen,
  onClose,
  onDelete,
  onRetry,
  content,
}: SourceDetailSheetProps) {
  if (!source) return null;

  const createdAt = new Date(source.created_at).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const formatSize = (bytes?: number) => {
    if (!bytes) return "Unknown";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleCopyContent = () => {
    if (content) {
      navigator.clipboard.writeText(content);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <SourceTypeIcon type={source.type} size="lg" />
          <div className="flex-1 min-w-0">
            <h2 className="text-h3 text-navy-900 truncate">{source.name}</h2>
            <p className="text-small text-neutral-500">
              Added {createdAt}
            </p>
          </div>
        </div>
      </ModalHeader>

      <ModalContent className="max-h-[60vh] overflow-y-auto">
        <div className="space-y-6">
          {/* Status */}
          <div>
            <h3 className="mb-2 text-small font-medium text-neutral-500 uppercase tracking-wide">
              Status
            </h3>
            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1 text-small font-medium",
                source.status === "ready" && "bg-green-100 text-green-700",
                source.status === "processing" && "bg-amber-100 text-amber-700",
                source.status === "error" && "bg-red-100 text-red-700"
              )}
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  source.status === "ready" && "bg-green-500",
                  source.status === "processing" && "bg-amber-500 animate-pulse",
                  source.status === "error" && "bg-red-500"
                )}
              />
              {source.status === "ready"
                ? "Ready"
                : source.status === "processing"
                ? "Processing"
                : "Error"}
            </div>
            {source.status === "error" && source.error_message && (
              <p className="mt-2 text-small text-red-600">
                {source.error_message}
              </p>
            )}
          </div>

          {/* Details */}
          <div>
            <h3 className="mb-2 text-small font-medium text-neutral-500 uppercase tracking-wide">
              Details
            </h3>
            <dl className="space-y-2">
              <div className="flex justify-between">
                <dt className="text-body text-neutral-500">Type</dt>
                <dd className="text-body font-medium text-navy-900 capitalize">
                  {source.type}
                </dd>
              </div>
              {source.size && (
                <div className="flex justify-between">
                  <dt className="text-body text-neutral-500">Size</dt>
                  <dd className="text-body font-medium text-navy-900">
                    {formatSize(source.size)}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Content Preview */}
          {content && (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-small font-medium text-neutral-500 uppercase tracking-wide">
                  Content Preview
                </h3>
                <Button variant="ghost" size="sm" onClick={handleCopyContent}>
                  <Copy className="mr-1 h-4 w-4" />
                  Copy
                </Button>
              </div>
              <div className="max-h-64 overflow-y-auto rounded-lg bg-neutral-50 p-4">
                <pre className="whitespace-pre-wrap text-small text-neutral-700 font-mono">
                  {content.substring(0, 2000)}
                  {content.length > 2000 && "..."}
                </pre>
              </div>
            </div>
          )}

          {/* URL Link */}
          {source.type === "url" && (
            <div>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => window.open(source.name, "_blank")}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Open URL
              </Button>
            </div>
          )}
        </div>
      </ModalContent>

      <ModalFooter>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        {source.status === "error" && onRetry && (
          <Button variant="secondary" onClick={onRetry}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Retry
          </Button>
        )}
        <Button variant="danger" onClick={onDelete}>
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </Button>
      </ModalFooter>
    </Modal>
  );
}
