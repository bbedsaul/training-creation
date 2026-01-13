"use client";

import { Sparkles } from "lucide-react";
import { Toggle, Select } from "@/components/ui";
import { SettingsSection } from "./SettingsSection";
import { SettingRow } from "./SettingRow";

type AISettingsProps = {
  aiSuggestions: boolean;
  aiAutoComplete: boolean;
  suggestionDelay: number;
  contentTone: string;
  onUpdate: (key: string, value: boolean | number | string) => void;
};

const delayOptions = [
  { value: "500", label: "Fast (0.5s)" },
  { value: "1000", label: "Normal (1s)" },
  { value: "2000", label: "Slow (2s)" },
];

const toneOptions = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "casual", label: "Casual" },
  { value: "formal", label: "Formal" },
];

export function AISettings({
  aiSuggestions,
  aiAutoComplete,
  suggestionDelay,
  contentTone,
  onUpdate,
}: AISettingsProps) {
  return (
    <SettingsSection
      id="ai"
      title="AI Assistant"
      description="Configure AI-powered features"
      icon={<Sparkles className="h-5 w-5" />}
    >
      <SettingRow
        label="AI suggestions"
        description="Get AI-powered content suggestions while editing"
      >
        <Toggle
          checked={aiSuggestions}
          onChange={(e) => onUpdate("aiSuggestions", e.target.checked)}
        />
      </SettingRow>

      <SettingRow
        label="Auto-complete"
        description="AI will suggest completions as you type"
      >
        <Toggle
          checked={aiAutoComplete}
          onChange={(e) => onUpdate("aiAutoComplete", e.target.checked)}
        />
      </SettingRow>

      {aiSuggestions && (
        <SettingRow
          label="Suggestion delay"
          description="How long to wait before showing suggestions"
        >
          <Select
            value={suggestionDelay.toString()}
            onChange={(e) => onUpdate("suggestionDelay", parseInt(e.target.value))}
            options={delayOptions}
            className="w-32"
          />
        </SettingRow>
      )}

      <SettingRow
        label="Content tone"
        description="Preferred tone for AI-generated content"
      >
        <Select
          value={contentTone}
          onChange={(e) => onUpdate("contentTone", e.target.value)}
          options={toneOptions}
          className="w-36"
        />
      </SettingRow>
    </SettingsSection>
  );
}
