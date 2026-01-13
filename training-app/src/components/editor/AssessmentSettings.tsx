"use client";

import { Input, Toggle, FormGroup } from "@/components/ui";

type AssessmentSettingsProps = {
  passingScore: number;
  retryLimit: number;
  timeLimit: number | null;
  shuffleQuestions: boolean;
  onChange: (settings: {
    passingScore?: number;
    retryLimit?: number;
    timeLimit?: number | null;
    shuffleQuestions?: boolean;
  }) => void;
};

export function AssessmentSettings({
  passingScore,
  retryLimit,
  timeLimit,
  shuffleQuestions,
  onChange,
}: AssessmentSettingsProps) {
  return (
    <div className="space-y-6 rounded-md border border-neutral-200 bg-white p-4">
      <h3 className="text-body font-medium text-navy-900">Assessment Settings</h3>

      <FormGroup>
        <Input
          label="Passing Score (%)"
          type="number"
          min={0}
          max={100}
          value={passingScore}
          onChange={(e) => onChange({ passingScore: parseInt(e.target.value) || 0 })}
        />
        <p className="mt-1 text-small text-neutral-500">
          Minimum percentage required to pass
        </p>
      </FormGroup>

      <FormGroup>
        <Input
          label="Retry Limit"
          type="number"
          min={0}
          value={retryLimit}
          onChange={(e) => onChange({ retryLimit: parseInt(e.target.value) || 0 })}
        />
        <p className="mt-1 text-small text-neutral-500">
          Number of attempts allowed (0 = unlimited)
        </p>
      </FormGroup>

      <FormGroup>
        <Input
          label="Time Limit (minutes)"
          type="number"
          min={0}
          value={timeLimit || ""}
          onChange={(e) => {
            const value = e.target.value ? parseInt(e.target.value) : null;
            onChange({ timeLimit: value });
          }}
          placeholder="No time limit"
        />
        <p className="mt-1 text-small text-neutral-500">
          Leave empty for no time limit
        </p>
      </FormGroup>

      <div className="flex items-center justify-between rounded-md bg-neutral-50 p-3">
        <div>
          <p className="text-small font-medium text-neutral-700">
            Shuffle Questions
          </p>
          <p className="text-caption text-neutral-500">
            Randomize question order for each attempt
          </p>
        </div>
        <Toggle
          checked={shuffleQuestions}
          onChange={(e) => onChange({ shuffleQuestions: e.target.checked })}
        />
      </div>
    </div>
  );
}
