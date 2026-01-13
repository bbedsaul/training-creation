"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import {
  PreviewHeader,
  PreviewProgress,
  VideoPreview,
  DocumentPreview,
  AssessmentPreview,
  PreviewNavigation,
} from "@/components/preview";
import { Spinner } from "@/components/ui";

type Task = {
  id: string;
  type: "video" | "document" | "assessment";
  title: string;
  content?: string;
  videoUrl?: string;
  duration?: number;
  questions?: Array<{
    id: string;
    type: "multiple-choice" | "true-false" | "short-answer";
    question: string;
    options?: string[];
    correctAnswer: string | number;
  }>;
};

type Module = {
  id: string;
  title: string;
  tasks: Task[];
  completed: boolean;
};

type Training = {
  id: string;
  title: string;
  modules: Module[];
};

// Mock data for preview
const mockTraining: Training = {
  id: "1",
  title: "Employee Onboarding Program",
  modules: [
    {
      id: "m1",
      title: "Welcome & Introduction",
      completed: false,
      tasks: [
        {
          id: "t1",
          type: "video",
          title: "Welcome to the Team",
          videoUrl: "",
          duration: 180,
        },
        {
          id: "t2",
          type: "document",
          title: "Company Overview",
          content: `
            <h2>About Our Company</h2>
            <p>Welcome to our organization! We're excited to have you join our team. This document will give you an overview of our company's history, mission, and values.</p>

            <h3>Our Mission</h3>
            <p>To provide exceptional products and services that make a positive impact on our customers' lives while fostering a culture of innovation and excellence.</p>

            <h3>Our Values</h3>
            <ul>
              <li><strong>Integrity:</strong> We do what's right, even when no one is watching.</li>
              <li><strong>Excellence:</strong> We strive for the highest quality in everything we do.</li>
              <li><strong>Collaboration:</strong> We work together to achieve great things.</li>
              <li><strong>Innovation:</strong> We embrace change and continuously improve.</li>
            </ul>

            <h3>Key Contacts</h3>
            <p>Your manager and HR representative will be your primary points of contact during your onboarding period. Don't hesitate to reach out with any questions!</p>
          `,
        },
      ],
    },
    {
      id: "m2",
      title: "Policies & Procedures",
      completed: false,
      tasks: [
        {
          id: "t3",
          type: "document",
          title: "Employee Handbook",
          content: `
            <h2>Employee Handbook Summary</h2>
            <p>This section covers the key policies you need to know as a new employee.</p>

            <h3>Work Hours</h3>
            <p>Standard work hours are 9:00 AM to 5:00 PM, Monday through Friday. Flexible arrangements may be available upon approval.</p>

            <h3>Time Off</h3>
            <p>You are entitled to 15 days of paid time off per year, plus company holidays. Time off requests should be submitted through the HR portal.</p>

            <h3>Code of Conduct</h3>
            <p>All employees are expected to maintain professional behavior and treat colleagues with respect.</p>
          `,
        },
        {
          id: "t4",
          type: "assessment",
          title: "Policy Knowledge Check",
          questions: [
            {
              id: "q1",
              type: "multiple-choice",
              question: "What are the standard work hours?",
              options: [
                "8:00 AM to 4:00 PM",
                "9:00 AM to 5:00 PM",
                "10:00 AM to 6:00 PM",
                "Flexible hours only",
              ],
              correctAnswer: 1,
            },
            {
              id: "q2",
              type: "true-false",
              question: "New employees receive 15 days of paid time off per year.",
              correctAnswer: "true",
            },
            {
              id: "q3",
              type: "multiple-choice",
              question: "How should time off requests be submitted?",
              options: [
                "Email your manager",
                "Through the HR portal",
                "Paper form",
                "Text message",
              ],
              correctAnswer: 1,
            },
          ],
        },
      ],
    },
    {
      id: "m3",
      title: "Your Role",
      completed: false,
      tasks: [
        {
          id: "t5",
          type: "video",
          title: "Role Expectations",
          videoUrl: "",
          duration: 300,
        },
      ],
    },
  ],
};

export default function PreviewPage() {
  const params = useParams();
  const [training, setTraining] = useState<Training | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [completedModules, setCompletedModules] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setTraining(mockTraining);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [params.id]);

  if (isLoading || !training) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const currentModule = training.modules[currentModuleIndex];
  const currentTask = currentModule.tasks[currentTaskIndex];
  const isTaskCompleted = completedModules.has(currentTask.id);

  const handleModuleSelect = (moduleId: string) => {
    const index = training.modules.findIndex((m) => m.id === moduleId);
    if (index !== -1) {
      setCurrentModuleIndex(index);
      setCurrentTaskIndex(0);
    }
  };

  const handlePrevious = () => {
    if (currentTaskIndex > 0) {
      setCurrentTaskIndex(currentTaskIndex - 1);
    } else if (currentModuleIndex > 0) {
      const prevModule = training.modules[currentModuleIndex - 1];
      setCurrentModuleIndex(currentModuleIndex - 1);
      setCurrentTaskIndex(prevModule.tasks.length - 1);
    }
  };

  const handleNext = () => {
    if (currentTaskIndex < currentModule.tasks.length - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1);
    } else if (currentModuleIndex < training.modules.length - 1) {
      setCurrentModuleIndex(currentModuleIndex + 1);
      setCurrentTaskIndex(0);
    }
  };

  const handleMarkComplete = () => {
    setCompletedModules(new Set([...Array.from(completedModules), currentTask.id]));
  };

  const totalTasks = training.modules.reduce((sum, m) => sum + m.tasks.length, 0);
  const currentTaskNumber = training.modules
    .slice(0, currentModuleIndex)
    .reduce((sum, m) => sum + m.tasks.length, 0) + currentTaskIndex + 1;

  const modulesWithCompletion = training.modules.map((m) => ({
    ...m,
    completed: m.tasks.every((t) => completedModules.has(t.id)),
  }));

  return (
    <div className="flex h-screen flex-col">
      <PreviewHeader
        trainingId={training.id}
        title={training.title}
        moduleCount={training.modules.length}
        currentModule={currentModuleIndex + 1}
      />

      <div className="flex flex-1 overflow-hidden">
        <PreviewProgress
          modules={modulesWithCompletion}
          currentModuleId={currentModule.id}
          onModuleSelect={handleModuleSelect}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto max-w-3xl px-8 py-8">
            {currentTask.type === "video" && (
              <VideoPreview
                title={currentTask.title}
                videoUrl={currentTask.videoUrl}
                duration={currentTask.duration}
                onComplete={handleMarkComplete}
              />
            )}

            {currentTask.type === "document" && (
              <DocumentPreview
                title={currentTask.title}
                content={currentTask.content || ""}
                estimatedReadTime={5}
                onComplete={handleMarkComplete}
              />
            )}

            {currentTask.type === "assessment" && currentTask.questions && (
              <AssessmentPreview
                title={currentTask.title}
                questions={currentTask.questions}
                passingScore={70}
                onComplete={(score) => {
                  if (score >= 70) {
                    handleMarkComplete();
                  }
                }}
              />
            )}
          </div>

          <PreviewNavigation
            currentIndex={currentTaskNumber - 1}
            totalCount={totalTasks}
            isCompleted={isTaskCompleted}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onMarkComplete={handleMarkComplete}
          />
        </main>
      </div>
    </div>
  );
}
