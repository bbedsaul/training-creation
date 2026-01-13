"use client";

import { useState, useEffect, useCallback } from "react";

const ONBOARDING_KEY = "onboarding-completed";
const FEATURE_HIGHLIGHTS_KEY = "feature-highlights-dismissed";

type UseOnboardingReturn = {
  isOnboardingComplete: boolean;
  showOnboarding: boolean;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  isFeatureHighlightDismissed: (featureId: string) => boolean;
  dismissFeatureHighlight: (featureId: string) => void;
  resetFeatureHighlights: () => void;
};

export function useOnboarding(): UseOnboardingReturn {
  const [isOnboardingComplete, setIsOnboardingComplete] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [dismissedHighlights, setDismissedHighlights] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Check localStorage for onboarding status
    const completed = localStorage.getItem(ONBOARDING_KEY);
    setIsOnboardingComplete(completed === "true");
    setShowOnboarding(completed !== "true");

    // Load dismissed feature highlights
    const dismissed = localStorage.getItem(FEATURE_HIGHLIGHTS_KEY);
    if (dismissed) {
      try {
        const parsed = JSON.parse(dismissed);
        setDismissedHighlights(new Set(parsed));
      } catch {
        // Invalid JSON, reset
        localStorage.removeItem(FEATURE_HIGHLIGHTS_KEY);
      }
    }
  }, []);

  const completeOnboarding = useCallback(() => {
    localStorage.setItem(ONBOARDING_KEY, "true");
    setIsOnboardingComplete(true);
    setShowOnboarding(false);
  }, []);

  const resetOnboarding = useCallback(() => {
    localStorage.removeItem(ONBOARDING_KEY);
    setIsOnboardingComplete(false);
    setShowOnboarding(true);
  }, []);

  const isFeatureHighlightDismissed = useCallback(
    (featureId: string) => {
      return dismissedHighlights.has(featureId);
    },
    [dismissedHighlights]
  );

  const dismissFeatureHighlight = useCallback((featureId: string) => {
    setDismissedHighlights((prev) => {
      const newSet = new Set(Array.from(prev));
      newSet.add(featureId);
      localStorage.setItem(
        FEATURE_HIGHLIGHTS_KEY,
        JSON.stringify(Array.from(newSet))
      );
      return newSet;
    });
  }, []);

  const resetFeatureHighlights = useCallback(() => {
    localStorage.removeItem(FEATURE_HIGHLIGHTS_KEY);
    setDismissedHighlights(new Set());
    // Also clear individual feature highlight keys
    Object.keys(localStorage)
      .filter((key) => key.startsWith("feature-highlight-"))
      .forEach((key) => localStorage.removeItem(key));
  }, []);

  return {
    isOnboardingComplete,
    showOnboarding,
    completeOnboarding,
    resetOnboarding,
    isFeatureHighlightDismissed,
    dismissFeatureHighlight,
    resetFeatureHighlights,
  };
}
