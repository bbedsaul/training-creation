"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/utils/cn";

type SettingsSectionProps = {
  id?: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  collapsible?: boolean;
  children: React.ReactNode;
  className?: string;
};

export function SettingsSection({
  id,
  title,
  description,
  icon,
  defaultOpen = true,
  collapsible = true,
  children,
  className,
}: SettingsSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div id={id}>
      <Card className={cn("overflow-hidden", className)}>
        <button
          type="button"
          onClick={() => collapsible && setIsOpen(!isOpen)}
          className={cn(
            "flex w-full items-center justify-between p-4 text-left",
            collapsible && "cursor-pointer hover:bg-neutral-50",
            !collapsible && "cursor-default"
          )}
          disabled={!collapsible}
        >
          <div className="flex items-center gap-3">
            {icon && (
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {icon}
              </div>
            )}
            <div>
              <h2 className="text-h4 text-navy-900">{title}</h2>
              {description && (
                <p className="text-small text-neutral-500">{description}</p>
              )}
            </div>
          </div>
          {collapsible && (
            isOpen ? (
              <ChevronUp className="h-5 w-5 text-neutral-400" />
            ) : (
              <ChevronDown className="h-5 w-5 text-neutral-400" />
            )
          )}
        </button>

        {isOpen && (
          <div className="border-t border-neutral-100 p-4">
            {children}
          </div>
        )}
      </Card>
    </div>
  );
}
