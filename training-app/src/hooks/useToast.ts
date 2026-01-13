"use client";

import { useState, useCallback } from "react";
import type { ToastData, ToastType } from "@/components/ui/Toast";

let toastIdCounter = 0;

function generateId(): string {
  return `toast-${++toastIdCounter}-${Date.now()}`;
}

type ToastOptions = {
  title: string;
  description?: string;
  duration?: number;
};

export function useToast() {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = useCallback((type: ToastType, options: ToastOptions) => {
    const toast: ToastData = {
      id: generateId(),
      type,
      ...options,
    };

    setToasts((prev) => [...prev, toast]);
    return toast.id;
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const dismissAll = useCallback(() => {
    setToasts([]);
  }, []);

  const success = useCallback(
    (options: ToastOptions) => addToast("success", options),
    [addToast]
  );

  const error = useCallback(
    (options: ToastOptions) => addToast("error", options),
    [addToast]
  );

  const warning = useCallback(
    (options: ToastOptions) => addToast("warning", options),
    [addToast]
  );

  const info = useCallback(
    (options: ToastOptions) => addToast("info", options),
    [addToast]
  );

  return {
    toasts,
    addToast,
    dismissToast,
    dismissAll,
    success,
    error,
    warning,
    info,
  };
}
