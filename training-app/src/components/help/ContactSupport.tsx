"use client";

import { useState } from "react";
import { Mail, MessageSquare } from "lucide-react";
import { Card, Button, Input, Textarea } from "@/components/ui";

export function ContactSupport() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitted(true);
    setIsSubmitting(false);
    setFormData({ subject: "", message: "" });
  };

  if (submitted) {
    return (
      <Card className="p-6">
        <div className="py-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
            <Mail className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-h4 text-navy-900">Message Sent</h3>
          <p className="mt-2 text-body text-neutral-500">
            We will get back to you within 24 hours.
          </p>
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => setSubmitted(false)}
          >
            Send Another Message
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-h3 text-navy-900">Contact Support</h2>
        <p className="mt-1 text-body text-neutral-500">
          Cannot find what you are looking for? Get in touch with us.
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-lg border border-neutral-100 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <p className="text-small font-medium text-navy-900">Email</p>
            <p className="text-small text-neutral-500">support@trainings.app</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-neutral-100 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <p className="text-small font-medium text-navy-900">Live Chat</p>
            <p className="text-small text-neutral-500">Mon-Fri, 9am-5pm EST</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Subject"
          placeholder="What do you need help with?"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          required
        />
        <Textarea
          label="Message"
          placeholder="Describe your issue or question..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={4}
          required
        />
        <Button type="submit" isLoading={isSubmitting} className="w-full sm:w-auto">
          Send Message
        </Button>
      </form>
    </Card>
  );
}
