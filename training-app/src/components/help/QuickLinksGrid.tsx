"use client";

import Link from "next/link";
import {
  BookOpen,
  FileText,
  Sparkles,
  Database,
  Settings,
  BarChart3
} from "lucide-react";
import { Card } from "@/components/ui";

type QuickLink = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
};

const quickLinks: QuickLink[] = [
  {
    title: "Create Training",
    description: "Start a new training from scratch or use AI",
    href: "/trainings/new",
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    title: "AI Generator",
    description: "Generate complete trainings with AI",
    href: "/ai",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: "Knowledge Base",
    description: "Manage your content sources",
    href: "/knowledge",
    icon: <Database className="h-5 w-5" />,
  },
  {
    title: "My Trainings",
    description: "View and manage all your trainings",
    href: "/trainings",
    icon: <FileText className="h-5 w-5" />,
  },
  {
    title: "Analytics",
    description: "Track your training performance",
    href: "/analytics",
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    title: "Settings",
    description: "Customize your preferences",
    href: "/settings",
    icon: <Settings className="h-5 w-5" />,
  },
];

export function QuickLinksGrid() {
  return (
    <Card className="p-6">
      <h2 className="mb-4 text-h3 text-navy-900">Quick Links</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {quickLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-start gap-3 rounded-lg border border-neutral-100 p-4 transition-all hover:border-primary/30 hover:bg-primary/5"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-600">
              {link.icon}
            </div>
            <div>
              <h3 className="text-body font-medium text-navy-900">{link.title}</h3>
              <p className="mt-0.5 text-small text-neutral-500">{link.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
}
