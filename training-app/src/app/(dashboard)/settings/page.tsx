"use client";

import { useState, useEffect } from "react";
import { Settings } from "lucide-react";
import {
  NotificationSettings,
  EditorSettings,
  AISettings,
  DisplaySettings,
} from "@/components/settings";
import { Spinner } from "@/components/ui";

type UserSettings = {
  emailNotifications: boolean;
  reviewNotifications: boolean;
  collaboratorNotifications: boolean;
  marketingEmails: boolean;
  autoSave: boolean;
  autoSaveInterval: number;
  spellCheck: boolean;
  showWordCount: boolean;
  aiSuggestions: boolean;
  aiAutoComplete: boolean;
  suggestionDelay: number;
  contentTone: string;
  theme: string;
  fontSize: string;
  language: string;
};

const defaultSettings: UserSettings = {
  emailNotifications: true,
  reviewNotifications: true,
  collaboratorNotifications: true,
  marketingEmails: false,
  autoSave: true,
  autoSaveInterval: 60,
  spellCheck: true,
  showWordCount: true,
  aiSuggestions: true,
  aiAutoComplete: false,
  suggestionDelay: 1000,
  contentTone: "professional",
  theme: "system",
  fontSize: "medium",
  language: "en",
};

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch("/api/settings");
      if (response.ok) {
        const data = await response.json();
        setSettings(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSetting = async (key: string, value: boolean | number | string) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);

    // Debounced save
    setIsSaving(true);
    try {
      await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSettings),
      });
    } catch (error) {
      console.error("Failed to save settings:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg">
          <Settings className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-h1 text-navy-900">Settings</h1>
          <p className="text-body text-neutral-500">
            Customize your experience
            {isSaving && (
              <span className="ml-2 text-primary">Saving...</span>
            )}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <NotificationSettings
          emailNotifications={settings.emailNotifications}
          reviewNotifications={settings.reviewNotifications}
          collaboratorNotifications={settings.collaboratorNotifications}
          marketingEmails={settings.marketingEmails}
          onUpdate={updateSetting}
        />

        <EditorSettings
          autoSave={settings.autoSave}
          autoSaveInterval={settings.autoSaveInterval}
          spellCheck={settings.spellCheck}
          showWordCount={settings.showWordCount}
          onUpdate={updateSetting}
        />

        <AISettings
          aiSuggestions={settings.aiSuggestions}
          aiAutoComplete={settings.aiAutoComplete}
          suggestionDelay={settings.suggestionDelay}
          contentTone={settings.contentTone}
          onUpdate={updateSetting}
        />

        <DisplaySettings
          theme={settings.theme}
          fontSize={settings.fontSize}
          language={settings.language}
          onUpdate={updateSetting}
        />
      </div>
    </div>
  );
}
