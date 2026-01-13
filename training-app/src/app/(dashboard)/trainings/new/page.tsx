"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout";
import { Button } from "@/components/ui";
import {
  CreateTrainingForm,
  WorkflowToggle,
  AICreateOption,
} from "@/components/trainings";

export default function NewTrainingPage() {
  const router = useRouter();
  const [workflow, setWorkflow] = useState<"manual" | "ai">("manual");

  return (
    <Container className="py-6">
      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="p-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-h1 text-navy-900">Create Training</h1>
      </div>

      {/* Workflow Selection */}
      <div className="mb-8">
        <p className="mb-4 text-body text-neutral-700">
          How would you like to create your training?
        </p>
        <WorkflowToggle value={workflow} onChange={setWorkflow} />
      </div>

      {/* Content based on workflow */}
      {workflow === "manual" ? (
        <div className="rounded-md border border-neutral-200 bg-white p-6 shadow-subtle">
          <h2 className="mb-4 text-h3 text-navy-900">Training Details</h2>
          <CreateTrainingForm onCancel={() => router.back()} />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-md border border-neutral-200 bg-white p-6 shadow-subtle">
            <h2 className="mb-2 text-h3 text-navy-900">AI-Powered Generation</h2>
            <p className="mb-6 text-body text-neutral-600">
              Let our AI create a complete training structure based on your description.
              You can edit and refine the content afterwards.
            </p>
            <AICreateOption />
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-neutral-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-neutral-50 px-4 text-small text-neutral-500">
                or start manually
              </span>
            </div>
          </div>

          <div className="rounded-md border border-neutral-200 bg-white p-6 shadow-subtle">
            <h2 className="mb-4 text-h3 text-navy-900">Manual Creation</h2>
            <CreateTrainingForm onCancel={() => router.back()} />
          </div>
        </div>
      )}
    </Container>
  );
}
