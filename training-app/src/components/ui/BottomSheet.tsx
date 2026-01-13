"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";

type BottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
};

export function BottomSheet({
  isOpen,
  onClose,
  title,
  children,
  className,
}: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Prevent body scroll when sheet is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/50 transition-opacity",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        className={cn(
          "fixed inset-x-0 bottom-0 z-50 max-h-[90vh] transform rounded-t-xl bg-white shadow-elevated transition-transform duration-300",
          isOpen ? "translate-y-0" : "translate-y-full",
          className
        )}
      >
        {/* Drag handle */}
        <div className="flex justify-center py-3">
          <div className="h-1 w-10 rounded-full bg-neutral-300" />
        </div>

        {/* Header */}
        {title && (
          <div className="border-b border-neutral-200 px-4 pb-3">
            <h2 className="text-center text-h3 text-navy-900">{title}</h2>
          </div>
        )}

        {/* Content */}
        <div className="overflow-y-auto pb-safe">{children}</div>
      </div>
    </>
  );
}

type SheetHeaderProps = {
  children: React.ReactNode;
  className?: string;
};

export function SheetHeader({ children, className }: SheetHeaderProps) {
  return (
    <div className={cn("border-b border-neutral-200 px-4 py-3", className)}>
      {typeof children === "string" ? (
        <h2 className="text-center text-h3 text-navy-900">{children}</h2>
      ) : (
        children
      )}
    </div>
  );
}

type SheetAction = {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  variant?: "default" | "danger";
  disabled?: boolean;
};

type SheetActionsProps = {
  actions: SheetAction[];
  className?: string;
};

export function SheetActions({ actions, className }: SheetActionsProps) {
  return (
    <div className={cn("p-2", className)}>
      {actions.map((action, index) => (
        <button
          key={index}
          onClick={action.onClick}
          disabled={action.disabled}
          className={cn(
            "flex w-full items-center gap-3 rounded-md px-4 py-3 text-left transition-colors",
            "disabled:cursor-not-allowed disabled:opacity-50",
            action.variant === "danger"
              ? "text-red-600 hover:bg-red-50"
              : "text-neutral-700 hover:bg-neutral-100"
          )}
        >
          {action.icon && <span className="flex-shrink-0">{action.icon}</span>}
          <span className="text-body font-medium">{action.label}</span>
        </button>
      ))}
    </div>
  );
}
