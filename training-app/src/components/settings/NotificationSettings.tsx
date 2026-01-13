"use client";

import { Bell } from "lucide-react";
import { Toggle } from "@/components/ui";
import { SettingsSection } from "./SettingsSection";
import { SettingRow } from "./SettingRow";

type NotificationSettingsProps = {
  emailNotifications: boolean;
  reviewNotifications: boolean;
  collaboratorNotifications: boolean;
  marketingEmails: boolean;
  onUpdate: (key: string, value: boolean) => void;
};

export function NotificationSettings({
  emailNotifications,
  reviewNotifications,
  collaboratorNotifications,
  marketingEmails,
  onUpdate,
}: NotificationSettingsProps) {
  return (
    <SettingsSection
      id="notifications"
      title="Notifications"
      description="Manage how you receive updates"
      icon={<Bell className="h-5 w-5" />}
    >
      <SettingRow
        label="Email notifications"
        description="Receive email updates about your trainings"
      >
        <Toggle
          checked={emailNotifications}
          onChange={(e) => onUpdate("emailNotifications", e.target.checked)}
        />
      </SettingRow>

      <SettingRow
        label="Review notifications"
        description="Get notified when trainings need your review"
      >
        <Toggle
          checked={reviewNotifications}
          onChange={(e) => onUpdate("reviewNotifications", e.target.checked)}
        />
      </SettingRow>

      <SettingRow
        label="Collaborator updates"
        description="Get notified when collaborators make changes"
      >
        <Toggle
          checked={collaboratorNotifications}
          onChange={(e) => onUpdate("collaboratorNotifications", e.target.checked)}
        />
      </SettingRow>

      <SettingRow
        label="Marketing emails"
        description="Receive tips and product updates"
      >
        <Toggle
          checked={marketingEmails}
          onChange={(e) => onUpdate("marketingEmails", e.target.checked)}
        />
      </SettingRow>
    </SettingsSection>
  );
}
