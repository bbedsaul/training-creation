"use client";

import { useState } from "react";
import { X, ChevronRight, ChevronLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/utils/cn";

type OnboardingStep = {
  id: string;
  title: string;
  description: string;
  image?: string;
};

const onboardingSteps: OnboardingStep[] = [
  {
    id: "welcome",
    title: "Welcome to Training Creator",
    description: "Create engaging training content with the power of AI. Let us show you around!",
  },
  {
    id: "create",
    title: "Create Trainings Easily",
    description: "Start from scratch or let AI generate complete training outlines from a simple prompt.",
  },
  {
    id: "ai",
    title: "AI-Powered Content",
    description: "Get intelligent suggestions, auto-generate questions, and improve your content with AI assistance.",
  },
  {
    id: "collaborate",
    title: "Collaborate with Your Team",
    description: "Invite team members, assign roles, and manage review workflows seamlessly.",
  },
  {
    id: "ready",
    title: "You are All Set!",
    description: "Start creating your first training or explore the AI generator to see what is possible.",
  },
];

type OnboardingOverlayProps = {
  onComplete: () => void;
  onSkip: () => void;
};

export function OnboardingOverlay({ onComplete, onSkip }: OnboardingOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const step = onboardingSteps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === onboardingSteps.length - 1;
  const progress = ((currentStep + 1) / onboardingSteps.length) * 100;

  const handleNext = () => {
    if (isLast) {
      onComplete();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/80 backdrop-blur-sm">
      <div className="relative w-full max-w-lg mx-4">
        {/* Skip button */}
        <button
          onClick={onSkip}
          className="absolute -top-12 right-0 flex items-center gap-1 text-small text-white/70 hover:text-white transition-colors"
        >
          Skip tour
          <X className="h-4 w-4" />
        </button>

        {/* Card */}
        <div className="rounded-2xl bg-white p-8 shadow-2xl">
          {/* Progress */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="text-small font-medium text-neutral-500">
                Step {currentStep + 1} of {onboardingSteps.length}
              </span>
            </div>
            <div className="h-1 w-24 rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="text-center py-6">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <Sparkles className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-h2 text-navy-900">{step.title}</h2>
            <p className="mt-3 text-body text-neutral-600 leading-relaxed">
              {step.description}
            </p>
          </div>

          {/* Step indicators */}
          <div className="mb-6 flex justify-center gap-2">
            {onboardingSteps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  index === currentStep
                    ? "w-6 bg-primary"
                    : "w-2 bg-neutral-200 hover:bg-neutral-300"
                )}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              variant="ghost"
              onClick={handlePrevious}
              disabled={isFirst}
              leftIcon={<ChevronLeft className="h-4 w-4" />}
            >
              Back
            </Button>
            <Button
              onClick={handleNext}
              rightIcon={!isLast ? <ChevronRight className="h-4 w-4" /> : undefined}
            >
              {isLast ? "Get Started" : "Next"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
