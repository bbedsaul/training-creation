"use client";

import { Palette } from "lucide-react";
import { Select } from "@/components/ui";
import { SettingsSection } from "./SettingsSection";
import { SettingRow } from "./SettingRow";

type DisplaySettingsProps = {
  theme: string;
  fontSize: string;
  language: string;
  onUpdate: (key: string, value: string) => void;
};

const themeOptions = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const fontSizeOptions = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

const languageOptions = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
];

export function DisplaySettings({
  theme,
  fontSize,
  language,
  onUpdate,
}: DisplaySettingsProps) {
  return (
    <SettingsSection
      id="display"
      title="Display"
      description="Customize appearance and accessibility"
      icon={<Palette className="h-5 w-5" />}
    >
      <SettingRow
        label="Theme"
        description="Choose your preferred color theme"
      >
        <Select
          value={theme}
          onChange={(e) => onUpdate("theme", e.target.value)}
          options={themeOptions}
          className="w-32"
        />
      </SettingRow>

      <SettingRow
        label="Font size"
        description="Adjust text size throughout the app"
      >
        <Select
          value={fontSize}
          onChange={(e) => onUpdate("fontSize", e.target.value)}
          options={fontSizeOptions}
          className="w-32"
        />
      </SettingRow>

      <SettingRow
        label="Language"
        description="Select your preferred language"
      >
        <Select
          value={language}
          onChange={(e) => onUpdate("language", e.target.value)}
          options={languageOptions}
          className="w-32"
        />
      </SettingRow>
    </SettingsSection>
  );
}
