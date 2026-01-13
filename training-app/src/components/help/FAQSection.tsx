"use client";

import { useState } from "react";
import { Search, HelpCircle } from "lucide-react";
import { Card, Input } from "@/components/ui";
import { FAQItem } from "./FAQItem";

type FAQ = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

const faqs: FAQ[] = [
  {
    id: "1",
    question: "How do I create a new training?",
    answer: "Click the 'New Training' button on your dashboard or trainings page. You'll be guided through setting up a title, description, and adding modules with various task types.",
    category: "Getting Started",
  },
  {
    id: "2",
    question: "What types of tasks can I add to a module?",
    answer: "You can add video tasks, document tasks (rich text content), and assessment tasks (multiple choice, true/false, short answer, and matching questions).",
    category: "Content Creation",
  },
  {
    id: "3",
    question: "How does the AI content generation work?",
    answer: "Our AI can generate complete training outlines from a simple prompt, suggest content improvements inline, and create assessment questions automatically. Select knowledge sources to provide context for more accurate generation.",
    category: "AI Features",
  },
  {
    id: "4",
    question: "How do I add collaborators to my training?",
    answer: "Open a training in the editor and click the collaborators icon. You can invite team members by email and assign them roles like author or reviewer.",
    category: "Collaboration",
  },
  {
    id: "5",
    question: "What is the review workflow?",
    answer: "Trainings go through states: draft → in_review → approved → published. Submit for review when ready, and reviewers can approve or request changes.",
    category: "Workflow",
  },
  {
    id: "6",
    question: "How do I restore a previous version?",
    answer: "Click the version history icon in the editor toolbar. You'll see all saved versions and can restore any previous version with one click.",
    category: "Version Control",
  },
  {
    id: "7",
    question: "Can I import content from external sources?",
    answer: "Yes! Use the Knowledge Base to add URLs, documents, or text snippets. This content can then be used as context for AI generation.",
    category: "Knowledge Base",
  },
  {
    id: "8",
    question: "How do I change my account settings?",
    answer: "Click your profile avatar and select Settings. You can customize notifications, editor preferences, AI behavior, and display options.",
    category: "Account",
  },
];

export function FAQSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = Array.from(new Set(filteredFaqs.map((faq) => faq.category)));

  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <HelpCircle className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-h3 text-navy-900">Frequently Asked Questions</h2>
          <p className="text-small text-neutral-500">Find answers to common questions</p>
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <Input
          type="text"
          placeholder="Search FAQs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {filteredFaqs.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-body text-neutral-500">No matching questions found.</p>
          <p className="mt-1 text-small text-neutral-400">
            Try a different search term or contact support.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="mb-3 text-small font-semibold uppercase tracking-wider text-neutral-400">
                {category}
              </h3>
              <div>
                {filteredFaqs
                  .filter((faq) => faq.category === category)
                  .map((faq) => (
                    <FAQItem key={faq.id} question={faq.question} answer={faq.answer} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
