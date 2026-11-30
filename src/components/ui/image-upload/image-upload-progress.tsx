"use client";

import {
  Clock,
  Upload,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import type {
  ImageUploadProgressProps,
  ImageUploadSize,
  ImageUploadStatus,
} from "./types";

import {
  formatFileSize,
  normalizeUploadProgress,
} from "./image-upload-utils";

/* =========================================
   Component Sizes
========================================= */

const containerSizes: Record<
  ImageUploadSize,
  string
> = {
  sm: "space-y-2 p-2.5",

  md: "space-y-3 p-3",

  lg: "space-y-4 p-4",
};

const iconContainerSizes: Record<
  ImageUploadSize,
  string
> = {
  sm: "h-8 w-8",

  md: "h-10 w-10",

  lg: "h-12 w-12",
};

const iconSizes: Record<
  ImageUploadSize,
  string
> = {
  sm: "h-4 w-4",

  md: "h-5 w-5",

  lg: "h-6 w-6",
};

const progressBarSizes: Record<
  ImageUploadSize,
  string
> = {
  sm: "h-1.5",

  md: "h-2",

  lg: "h-2.5",
};

/* =========================================
   Upload Status Configuration
========================================= */

const statusConfig = {
  pending: {
    label: "Ready to upload",

    icon: Clock,

    textClass: "text-warning",

    backgroundClass: "bg-warning-light",

    progressClass: "bg-gold",
  },

  uploading: {
    label: "Uploading image...",

    icon: LoaderCircle,

    textClass: "text-info",

    backgroundClass: "bg-info-light",

    progressClass: "bg-burgundy",
  },

  success: {
    label: "Uploaded successfully",

    icon: CheckCircle2,

    textClass: "text-success",

    backgroundClass: "bg-success-light",

    progressClass: "bg-success",
  },

  error: {
    label: "Upload failed",

    icon: AlertCircle,

    textClass: "text-danger",

    backgroundClass: "bg-danger-light",

    progressClass: "bg-danger",
  },
} satisfies Record<
  ImageUploadStatus,
  {
    label: string;
    icon: typeof Clock;
    textClass: string;
    backgroundClass: string;
    progressClass: string;
  }
>;

/* =========================================
   Image Upload Progress Component
========================================= */

export function ImageUploadProgress({
  image,

  size = "md",

  variant = "default",

  showIcon = true,

  showFileName = true,

  showFileSize = true,

  showStatus = true,

  showPercentage = true,

  showProgressBar = true,

  showSuccessProgress = true,

  showErrorMessage = true,

  allowCancel = true,

  allowRetry = true,

  allowRemove = true,

  disabled = false,

  onUpload,

  onCancel,

  onRetry,

  onRemove,

  className,
}: ImageUploadProgressProps) {
  /* =========================================
     Derived State
  ========================================= */

  const isPending =
    image.status === "pending";

  const isUploading =
    image.status === "uploading";

  const isSuccess =
    image.status === "success";

  const hasError =
    image.status === "error";

  const progress =
    isSuccess
      ? 100
      : normalizeUploadProgress(
          image.progress
        );

  const status =
    statusConfig[image.status];

  const StatusIcon =
    status.icon;

  const canUpload =
    isPending &&
    Boolean(onUpload);

  const canCancel =
    isUploading &&
    allowCancel &&
    Boolean(onCancel);

  const canRetry =
    hasError &&
    allowRetry &&
    Boolean(onRetry);

  const canRemove =
    allowRemove &&
    Boolean(onRemove) &&
    !isUploading;

  const shouldShowProgress =
    isUploading ||
    (
      isSuccess &&
      showSuccessProgress
    );

  const hasActions =
    canUpload ||
    canCancel ||
    canRetry;

  const hasHeader =
    showIcon ||
    showFileName ||
    (
      showFileSize &&
      image.size !== undefined
    ) ||
    showStatus ||
    canRemove;

  /* =========================================
     Component
  ========================================= */

  return (
    <div
      aria-busy={isUploading}
      className={cn(
        "min-w-0 w-full",

        variant === "default" &&
          "rounded-brand-lg border border-border bg-white",

        variant === "compact" &&
          "rounded-brand-md bg-surface-muted",

        variant === "minimal" &&
          "bg-transparent",

        variant !== "minimal" &&
          containerSizes[size],

        variant === "minimal" &&
          "space-y-2",

        hasError &&
          variant === "default" &&
          "border-danger",

        disabled &&
          "opacity-60",

        className
      )}
    >
      {/* ===================================
          File Information
      ==================================== */}

      {hasHeader && (
        <div className="flex items-start gap-3">
          {/* Status Icon */}

          {showIcon && (
            <div
              className={cn(
                "flex shrink-0 items-center justify-center",

                "rounded-brand-md",

                iconContainerSizes[size],

                status.backgroundClass,

                status.textClass
              )}
            >
              <StatusIcon
                className={cn(
                  iconSizes[size],

                  isUploading &&
                    "animate-spin"
                )}
                aria-hidden="true"
              />
            </div>
          )}

          {/* File Details */}

          <div className="min-w-0 flex-1">
            {showFileName && (
              <p
                title={image.name}
                className={cn(
                  "truncate font-medium text-text-primary",

                  size === "sm"
                    ? "text-xs"
                    : "text-sm"
                )}
              >
                {image.name}
              </p>
            )}

            {showFileSize &&
              image.size !== undefined && (
                <p className="mt-0.5 text-xs text-text-muted">
                  {formatFileSize(
                    image.size
                  )}
                </p>
              )}

            {/* Status Label */}

            {showStatus && (
              <p
                role="status"
                className={cn(
                  "mt-1 text-xs font-medium",

                  status.textClass
                )}
              >
                {status.label}
              </p>
            )}
          </div>

          {/* Remove Button */}

          {canRemove && (
            <button
              type="button"
              disabled={disabled}
              onClick={onRemove}
              title="Remove image"
              aria-label={
                `Remove ${image.name}`
              }
              className={cn(
                "flex h-8 w-8 shrink-0",

                "items-center justify-center",

                "rounded-brand-sm",

                "text-text-muted",

                "transition-colors",

                "hover:bg-danger-light",

                "hover:text-danger",

                "disabled:cursor-not-allowed",

                "disabled:opacity-50"
              )}
            >
              <X
                className="h-4 w-4"
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      )}

      {/* ===================================
          Upload Progress
      ==================================== */}

      {shouldShowProgress &&
        (
          showProgressBar ||
          showPercentage
        ) && (
          <div className="space-y-1.5">
            {/* Percentage */}

            {showPercentage && (
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-text-muted">
                  Upload progress
                </span>

                <span
                  className={cn(
                    "font-semibold",

                    isSuccess
                      ? "text-success"
                      : "text-burgundy"
                  )}
                >
                  {progress}%
                </span>
              </div>
            )}

            {/* Progress Bar */}

            {showProgressBar && (
              <div
                role="progressbar"
                aria-label={
                  `Upload progress for ${image.name}`
                }
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                className={cn(
                  "w-full overflow-hidden",

                  "rounded-full bg-blush",

                  progressBarSizes[size]
                )}
              >
                <div
                  className={cn(
                    "h-full rounded-full",

                    "transition-all duration-300",

                    "motion-reduce:transition-none",

                    status.progressClass
                  )}
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>
            )}
          </div>
        )}

      {/* ===================================
          Error Message
      ==================================== */}

      {hasError &&
        showErrorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-brand-sm bg-danger-light p-2.5"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-danger"
              aria-hidden="true"
            />

            <p className="min-w-0 break-words text-xs leading-relaxed text-danger">
              {image.error ||
                "Unable to upload this image. Please try again."}
            </p>
          </div>
        )}

      {/* ===================================
          Upload Actions
      ==================================== */}

      {hasActions && (
        <div
          className={cn(
            "flex flex-wrap items-center gap-2",

            variant === "default" &&
              "border-t border-border-light pt-2.5"
          )}
        >
          {/* Manual Upload */}

          {canUpload && (
            <Button
              type="button"
              size="sm"
              disabled={disabled}
              onClick={onUpload}
            >
              <Upload
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />

              Upload
            </Button>
          )}

          {/* Cancel Upload */}

          {canCancel && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={disabled}
              onClick={onCancel}
            >
              <X
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />

              Cancel Upload
            </Button>
          )}

          {/* Retry Upload */}

          {canRetry && (
            <Button
              type="button"
              size="sm"
              disabled={disabled}
              onClick={onRetry}
            >
              <RefreshCw
                className="h-3.5 w-3.5"
                aria-hidden="true"
              />

              Retry Upload
            </Button>
          )}

          {/* Remove Failed Upload */}

          {hasError &&
            canRemove && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={disabled}
                onClick={onRemove}
                className="text-danger hover:bg-danger-light hover:text-danger"
              >
                <Trash2
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />

                Remove
              </Button>
            )}
        </div>
      )}
    </div>
  );
}