"use client";

import Link from "next/link";
import { ArrowLeft, Edit, ExternalLink, Eye } from "lucide-react";
import { Button } from "@/components/ui";

type PreviewHeaderProps = {
  trainingId: string;
  title: string;
  moduleCount: number;
  currentModule: number;
};

export function PreviewHeader({
  trainingId,
  title,
  moduleCount,
  currentModule,
}: PreviewHeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-neutral-100 bg-white/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Link
            href={`/trainings/${trainingId}/edit`}
            className="flex items-center gap-2 text-neutral-500 hover:text-navy-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to Editor</span>
          </Link>
          <div className="h-6 w-px bg-neutral-200" />
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-primary" />
            <span className="text-small font-medium text-primary">Preview Mode</span>
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-body font-semibold text-navy-900 line-clamp-1">{title}</h1>
          <p className="text-xs text-neutral-500">
            Module {currentModule} of {moduleCount}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<Edit className="h-4 w-4" />}
            onClick={() => window.location.href = `/trainings/${trainingId}/edit`}
          >
            <span className="hidden sm:inline">Edit</span>
          </Button>
          <Button
            size="sm"
            leftIcon={<ExternalLink className="h-4 w-4" />}
          >
            <span className="hidden sm:inline">Share</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
