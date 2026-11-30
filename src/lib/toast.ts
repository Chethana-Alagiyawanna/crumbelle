"use client";

import { toast } from "sonner";
import type { ExternalToast } from "sonner";

export interface ToastOptions extends ExternalToast {
  description?: string;
}

export interface PromiseToastMessages<T> {
  loading: string;
  success: string | ((data: T) => string);
  error: string | ((error: unknown) => string);
}

export const notify = {
  // Standard notification
  message(
    title: string,
    options?: ToastOptions
  ) {
    return toast(title, {
      duration: 4000,
      ...options,
    });
  },

  // Success notification
  success(
    title: string,
    options?: ToastOptions
  ) {
    return toast.success(title, {
      duration: 4000,
      ...options,
    });
  },

  // Error notification
  error(
    title: string,
    options?: ToastOptions
  ) {
    return toast.error(title, {
      duration: 6000,
      ...options,
    });
  },

  // Warning notification
  warning(
    title: string,
    options?: ToastOptions
  ) {
    return toast.warning(title, {
      duration: 5000,
      ...options,
    });
  },

  // Information notification
  info(
    title: string,
    options?: ToastOptions
  ) {
    return toast.info(title, {
      duration: 4000,
      ...options,
    });
  },

  // Loading notification
  loading(
    title: string,
    options?: ToastOptions
  ) {
    return toast.loading(title, {
      ...options,
      duration: Infinity,
    });
  },

  // Promise-based notification
  promise<T>(
    operation: Promise<T> | (() => Promise<T>),
    messages: PromiseToastMessages<T>
  ) {
    return toast.promise(operation, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
    });
  },

  // Dismiss a specific notification
  dismiss(id: string | number) {
    return toast.dismiss(id);
  },

  // Dismiss all notifications
  dismissAll() {
    return toast.dismiss();
  },
};