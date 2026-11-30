"use client";

import { useState } from "react";
import {
  Trash2,
  TriangleAlert,
  CircleCheck,
  Info,
  type LucideIcon,
} from "lucide-react";

import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ConfirmationVariant =
  | "danger"
  | "warning"
  | "success"
  | "info";

export interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;

  title: string;
  description: string;

  confirmText?: string;
  cancelText?: string;

  variant?: ConfirmationVariant;

  isLoading?: boolean;
  icon?: LucideIcon;

  errorMessage?: string;
}

const variantStyles = {
  danger: {
    icon: Trash2,
    iconBackground: "bg-danger-light",
    iconColor: "text-danger",
    buttonVariant: "danger",
  },

  warning: {
    icon: TriangleAlert,
    iconBackground: "bg-warning-light",
    iconColor: "text-warning",
    buttonVariant: "primary",
  },

  success: {
    icon: CircleCheck,
    iconBackground: "bg-success-light",
    iconColor: "text-success",
    buttonVariant: "primary",
  },

  info: {
    icon: Info,
    iconBackground: "bg-info-light",
    iconColor: "text-info",
    buttonVariant: "primary",
  },
} as const;

export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "info",
  isLoading = false,
  icon,
  errorMessage = "Something went wrong. Please try again.",
}: ConfirmationDialogProps) {
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] = useState("");

  const styles = variantStyles[variant];

  const DialogIcon = icon ?? styles.icon;

  const loading = isLoading || isSubmitting;

  function handleClose() {
    if (loading) return;

    setError("");
    onClose();
  }

  async function handleConfirm() {
    if (loading) return;

    setError("");
    setIsSubmitting(true);

    try {
      await onConfirm();

      onClose();
    } catch {
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={title}
      size="sm"
      isLoading={loading}
      closeOnBackdrop={!loading}
      closeOnEscape={!loading}
      contentClassName="px-5 py-6 sm:px-6"
    >
      <div className="flex flex-col items-center text-center">

        {/* Confirmation icon */}
        <div
          className={cn(
            "mb-5 flex h-16 w-16",
            "items-center justify-center",
            "rounded-full",
            styles.iconBackground,
            styles.iconColor
          )}
        >
          <DialogIcon
            size={30}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        {/* Confirmation description */}
        <p className="text-sm leading-relaxed text-text-secondary">
          {description}
        </p>

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className={cn(
              "mt-4 w-full",
              "rounded-brand-md",
              "border border-danger/20",
              "bg-danger-light",
              "px-4 py-3",
              "text-sm text-danger"
            )}
          >
            {error}
          </div>
        )}

        {/* Action buttons */}
        <div
          className={cn(
            "mt-6 flex w-full",
            "flex-col-reverse gap-3",
            "sm:flex-row"
          )}
        >
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={loading}
            className="flex-1"
          >
            {cancelText}
          </Button>

          <Button
            type="button"
            variant={styles.buttonVariant}
            onClick={handleConfirm}
            isLoading={loading}
            disabled={loading}
            className="flex-1"
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}