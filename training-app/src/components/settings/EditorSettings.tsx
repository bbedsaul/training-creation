"use client";

import { Edit3 } from "lucide-react";
import { Toggle, Select } from "@/components/ui";
import { SettingsSection } from "./SettingsSection";
import { SettingRow } from "./SettingRow";

type EditorSettingsProps = {
  autoSave: boolean;
  autoSaveInterval: number;
  spellCheck: boolean;
  showWordCount: boolean;
  onUpdate: (key: string, value: boolean | number) => void;
};

const intervalOptions = [
  { value: "30", label: "30 seconds" },
  { value: "60", label: "1 minute" },
  { value: "120", label: "2 minutes" },
  { value: "300", label: "5 minutes" },
];

export function EditorSettings({
  autoSave,
  autoSaveInterval,
  spellCheck,
  showWordCount,
  onUpdate,
}: EditorSettingsProps) {
  return (
    <SettingsSection
      id="editor"
      title="Editor"
      description="Customize your editing experience"
      icon={<Edit3 className="h-5 w-5" />}
    >
      <SettingRow
        label="Auto-save"
        description="Automatically save your work as you type"
      >
        <Toggle
          checked={autoSave}
          onChange={(e) => onUpdate("autoSave", e.target.checked)}
        />
      </SettingRow>

      {autoSave && (
        <SettingRow
          label="Auto-save interval"
          description="How often to save changes"
        >
          <Select
            value={autoSaveInterval.toString()}
            onChange={(e) => onUpdate("autoSaveInterval", parseInt(e.target.value))}
            options={intervalOptions}
            className="w-32"
          />
        </SettingRow>
      )}

      <SettingRow
        label="Spell check"
        description="Highlight spelling errors in the editor"
      >
        <Toggle
          checked={spellCheck}
          onChange={(e) => onUpdate("spellCheck", e.target.checked)}
        />
      </SettingRow>

      <SettingRow
        label="Word count"
        description="Show word count in the editor"
      >
        <Toggle
          checked={showWordCount}
          onChange={(e) => onUpdate("showWordCount", e.target.checked)}
        />
      </SettingRow>
    </SettingsSection>
  );
}
