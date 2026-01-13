"use client";

import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/utils/cn";

type Position = "top" | "bottom" | "left" | "right";

type FeatureHighlightProps = {
  id: string;
  title: string;
  description: string;
  position?: Position;
  children: React.ReactNode;
  onDismiss?: () => void;
  showOnce?: boolean;
};

const positionClasses: Record<Position, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-3",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-3",
  left: "right-full top-1/2 -translate-y-1/2 mr-3",
  right: "left-full top-1/2 -translate-y-1/2 ml-3",
};

const arrowClasses: Record<Position, string> = {
  top: "top-full left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-navy-800",
  bottom: "bottom-full left-1/2 -translate-x-1/2 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-navy-800",
  left: "left-full top-1/2 -translate-y-1/2 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-navy-800",
  right: "right-full top-1/2 -translate-y-1/2 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-navy-800",
};

export function FeatureHighlight({
  id,
  title,
  description,
  position = "bottom",
  children,
  onDismiss,
  showOnce = true,
}: FeatureHighlightProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showOnce) {
      const dismissed = localStorage.getItem(`feature-highlight-${id}`);
      if (dismissed) {
        setIsDismissed(true);
        return;
      }
    }
    // Small delay before showing
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, [id, showOnce]);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    if (showOnce) {
      localStorage.setItem(`feature-highlight-${id}`, "true");
    }
    onDismiss?.();
  };

  if (isDismissed) {
    return <>{children}</>;
  }

  return (
    <div ref={containerRef} className="relative inline-block">
      {children}

      {isVisible && (
        <>
          {/* Backdrop highlight */}
          <div className="absolute inset-0 -m-2 rounded-lg ring-4 ring-primary/30 pointer-events-none animate-pulse" />

          {/* Tooltip */}
          <div
            className={cn(
              "absolute z-50 w-64 rounded-lg bg-navy-800 p-4 shadow-xl",
              positionClasses[position]
            )}
          >
            {/* Arrow */}
            <div className={cn("absolute h-0 w-0", arrowClasses[position])} />

            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="absolute right-2 top-2 rounded p-1 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Content */}
            <h4 className="pr-6 text-small font-semibold text-white">{title}</h4>
            <p className="mt-1 text-xs text-white/70 leading-relaxed">{description}</p>

            <button
              onClick={handleDismiss}
              className="mt-3 text-xs font-medium text-primary-light hover:text-white transition-colors"
            >
              Got it
            </button>
          </div>
        </>
      )}
    </div>
  );
}
