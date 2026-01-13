"use client";

import { useState, useCallback } from "react";
import { Upload, X, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { Modal, ModalHeader, ModalContent, ModalFooter, Button, ProgressBar } from "@/components/ui";
import { cn } from "@/utils/cn";

type FileUploadZoneProps = {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (files: File[]) => Promise<void>;
  acceptedTypes?: string[];
  maxSize?: number; // in bytes
  maxFiles?: number;
};

type UploadFile = {
  file: File;
  id: string;
  status: "pending" | "uploading" | "success" | "error";
  progress: number;
  error?: string;
};

const DEFAULT_ACCEPTED_TYPES = [
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".md",
  ".csv",
  ".xlsx",
  ".pptx",
];

const DEFAULT_MAX_SIZE = 10 * 1024 * 1024; // 10MB

export function FileUploadZone({
  isOpen,
  onClose,
  onUpload,
  acceptedTypes = DEFAULT_ACCEPTED_TYPES,
  maxSize = DEFAULT_MAX_SIZE,
  maxFiles = 10,
}: FileUploadZoneProps) {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const validateFile = (file: File): string | null => {
    const ext = `.${file.name.split(".").pop()?.toLowerCase()}`;
    if (!acceptedTypes.includes(ext)) {
      return `File type ${ext} is not supported`;
    }
    if (file.size > maxSize) {
      return `File exceeds ${formatSize(maxSize)} limit`;
    }
    return null;
  };

  const addFiles = (newFiles: FileList | File[]) => {
    const fileArray = Array.from(newFiles);
    const remainingSlots = maxFiles - files.length;

    if (remainingSlots <= 0) return;

    const filesToAdd = fileArray.slice(0, remainingSlots).map((file) => {
      const error = validateFile(file);
      return {
        file,
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        status: error ? "error" : "pending",
        progress: 0,
        error,
      } as UploadFile;
    });

    setFiles((prev) => [...prev, ...filesToAdd]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    addFiles(e.dataTransfer.files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(e.target.files);
    }
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleUpload = async () => {
    const validFiles = files.filter((f) => f.status === "pending");
    if (validFiles.length === 0) return;

    setIsUploading(true);

    // Update status to uploading
    setFiles((prev) =>
      prev.map((f) =>
        f.status === "pending" ? { ...f, status: "uploading" } : f
      )
    );

    try {
      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 20) {
        setFiles((prev) =>
          prev.map((f) =>
            f.status === "uploading" ? { ...f, progress } : f
          )
        );
        await new Promise((resolve) => setTimeout(resolve, 200));
      }

      await onUpload(validFiles.map((f) => f.file));

      // Mark as success
      setFiles((prev) =>
        prev.map((f) =>
          f.status === "uploading" ? { ...f, status: "success", progress: 100 } : f
        )
      );

      // Close after short delay
      setTimeout(() => {
        handleClose();
      }, 1000);
    } catch {
      setFiles((prev) =>
        prev.map((f) =>
          f.status === "uploading"
            ? { ...f, status: "error", error: "Upload failed" }
            : f
        )
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleClose = () => {
    setFiles([]);
    setIsDragOver(false);
    onClose();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const pendingFiles = files.filter((f) => f.status === "pending");

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <ModalHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
            <Upload className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-h3">Upload Files</span>
        </div>
      </ModalHeader>

      <ModalContent>
        <div className="space-y-4">
          {/* Drop zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "rounded-xl border-2 border-dashed p-8 text-center transition-colors",
              isDragOver
                ? "border-primary bg-primary/5"
                : "border-neutral-300 bg-neutral-50"
            )}
          >
            <Upload
              className={cn(
                "mx-auto mb-4 h-12 w-12",
                isDragOver ? "text-primary" : "text-neutral-400"
              )}
            />
            <p className="mb-2 text-body font-medium text-navy-900">
              Drag and drop files here
            </p>
            <p className="mb-4 text-small text-neutral-500">
              or click to browse
            </p>
            <input
              type="file"
              multiple
              accept={acceptedTypes.join(",")}
              onChange={handleFileInput}
              className="hidden"
              id="file-input"
            />
            <label
              htmlFor="file-input"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-neutral-200 bg-white px-4 py-2 text-body font-medium text-navy-900 transition-colors hover:bg-neutral-50"
            >
              Browse Files
            </label>
            <p className="mt-4 text-caption text-neutral-400">
              Supported: {acceptedTypes.join(", ")} • Max {formatSize(maxSize)} per file
            </p>
          </div>

          {/* File list */}
          {files.length > 0 && (
            <div className="space-y-2">
              <p className="text-small font-medium text-neutral-700">
                {files.length} file{files.length !== 1 ? "s" : ""} selected
              </p>
              {files.map((file) => (
                <div
                  key={file.id}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border p-3",
                    file.status === "error"
                      ? "border-red-200 bg-red-50"
                      : file.status === "success"
                      ? "border-green-200 bg-green-50"
                      : "border-neutral-200 bg-white"
                  )}
                >
                  {file.status === "success" ? (
                    <CheckCircle className="h-5 w-5 shrink-0 text-green-500" />
                  ) : file.status === "error" ? (
                    <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
                  ) : (
                    <FileText className="h-5 w-5 shrink-0 text-neutral-400" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-small font-medium text-navy-900">
                      {file.file.name}
                    </p>
                    {file.status === "uploading" ? (
                      <ProgressBar
                        value={file.progress}
                        max={100}
                        size="sm"
                        className="mt-1"
                      />
                    ) : file.error ? (
                      <p className="text-caption text-red-600">{file.error}</p>
                    ) : (
                      <p className="text-caption text-neutral-500">
                        {formatSize(file.file.size)}
                      </p>
                    )}
                  </div>
                  {file.status !== "uploading" && file.status !== "success" && (
                    <button
                      type="button"
                      onClick={() => removeFile(file.id)}
                      className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </ModalContent>

      <ModalFooter>
        <Button
          variant="secondary"
          onClick={handleClose}
          disabled={isUploading}
        >
          Cancel
        </Button>
        <Button
          onClick={handleUpload}
          disabled={pendingFiles.length === 0 || isUploading}
          isLoading={isUploading}
        >
          <Upload className="mr-2 h-4 w-4" />
          Upload {pendingFiles.length > 0 ? `(${pendingFiles.length})` : ""}
        </Button>
      </ModalFooter>
    </Modal>
  );
}
