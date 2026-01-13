"use client";

import { HelpCircle } from "lucide-react";
import { FAQSection, QuickLinksGrid, ContactSupport } from "@/components/help";

export default function HelpPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg">
          <HelpCircle className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-h1 text-navy-900">Help Center</h1>
          <p className="text-body text-neutral-500">
            Find answers and get support
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <QuickLinksGrid />
        <FAQSection />
        <ContactSupport />
      </div>
    </div>
  );
}
