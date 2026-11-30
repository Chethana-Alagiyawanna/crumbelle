"use client";

import { useState } from "react";

import {
  FileImage,
  ImageOff,
  Star,
  X,
  Trash2,
  RefreshCw,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { ImageUploadProgress } from "./image-upload-progress";

import type {
  ImagePreviewProps,
  ImageUploadSize,
} from "./types";

import {
  formatFileSize,
  IMAGE_ASPECT_RATIO_CLASSES,
} from "./image-upload-utils";

/* =========================================
   Preview Sizes
========================================= */

const contentSizes: Record<ImageUploadSize, string> = {
  sm: "space-y-2 p-2.5",
  md: "space-y-3 p-3",
  lg: "space-y-4 p-4",
};

const iconSizes: Record<ImageUploadSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

/* =========================================
   Image Preview
========================================= */

export function ImagePreview({
  image,
  size = "md",
  aspectRatio = "square",
  showPreview = true,
  showFileName = true,
  showFileSize = true,
  showDimensions = true,
  showProgress = true,
  showStatus = true,
  showPrimaryBadge = true,
  allowRemove = true,
  allowReplace = true,
  allowPrimarySelection = false,
  disabled = false,
  readOnly = false,
  onRemove,
  onReplace,
  onRetry,
  onCancel,
  onUpload,
  onSetPrimary,
  overlay,
  actions,
  className,
  imageClassName,
}: ImagePreviewProps) {
  const [failedPreviewUrl, setFailedPreviewUrl] =
    useState<string | null>(null);

  const isDisabled = disabled || readOnly;

  const isUploading = image.status === "uploading";

  const hasError = image.status === "error";

  const isPrimary = Boolean(image.isPrimary);

  const previewUrl =
    image.previewUrl || image.uploadedUrl || "";

  const previewFailed =
    !previewUrl ||
    failedPreviewUrl === previewUrl;

  const hasDimensions = Boolean(
    image.width && image.height
  );

  const canRemove =
    allowRemove &&
    Boolean(onRemove) &&
    !readOnly;

  const canReplace =
    allowReplace &&
    Boolean(onReplace) &&
    !readOnly &&
    !isUploading;

  const canSetPrimary =
    allowPrimarySelection &&
    Boolean(onSetPrimary) &&
    !readOnly;

  const hasActions =
    canRemove ||
    canReplace ||
    canSetPrimary ||
    Boolean(actions);

  const showUploadDetails =
    showStatus ||
    showProgress ||
    hasError ||
    (!readOnly &&
      Boolean(onUpload || onRetry || onCancel));

  return (
    <div
      aria-busy={isUploading}
      className={cn(
        "min-w-0 overflow-hidden",
        "rounded-brand-lg border border-border bg-white",
        "transition-colors duration-200",

        isPrimary &&
          showPrimaryBadge &&
          "border-gold",

        hasError && "border-danger",

        disabled && "opacity-70",

        className
      )}
    >
      {/* Image Preview */}

      {showPreview && (
        <div
          className={cn(
            "relative overflow-hidden bg-surface-muted",

            IMAGE_ASPECT_RATIO_CLASSES[aspectRatio],

            imageClassName
          )}
        >
          {previewFailed ? (
            <div className="flex h-full min-h-28 flex-col items-center justify-center gap-2 p-4 text-text-muted">
              <ImageOff
                className="h-8 w-8"
                aria-hidden="true"
              />

              <span className="text-center text-xs">
                Preview unavailable
              </span>
            </div>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={previewUrl}
              alt={image.altText || image.name}
              draggable={false}
              className={cn(
                "h-full w-full object-cover",

                aspectRatio === "auto" &&
                  "h-auto object-contain"
              )}
              onError={() =>
                setFailedPreviewUrl(previewUrl)
              }
            />
          )}

          {/* Primary Badge */}

          {showPrimaryBadge && isPrimary && (
            <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-burgundy px-2.5 py-1 text-[10px] font-medium text-white">
              <Star
                className="h-3 w-3 fill-current"
                aria-hidden="true"
              />

              Primary
            </span>
          )}

          {/* Quick Remove */}

          {canRemove && (
            <button
              type="button"
              disabled={isDisabled}
              onClick={() => onRemove?.(image.id)}
              aria-label={`Remove ${image.name}`}
              title="Remove image"
              className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-danger shadow-brand-sm transition-colors hover:bg-danger hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <X
                className="h-4 w-4"
                aria-hidden="true"
              />
            </button>
          )}

          {/* Dimensions */}

          {showDimensions && hasDimensions && (
            <span className="absolute bottom-2 left-2 rounded-brand-sm bg-black/60 px-2 py-1 text-[10px] text-white">
              {image.width} × {image.height} px
            </span>
          )}

          {overlay}
        </div>
      )}

      {/* Image Information */}

      <div className={contentSizes[size]}>
        {(showFileName ||
          showFileSize ||
          (!showPreview && showDimensions) ||
          (!showPreview &&
            showPrimaryBadge &&
            isPrimary)) && (
          <div className="flex items-start gap-2.5">
            <div
              className={cn(
                "flex shrink-0 items-center justify-center",
                "rounded-brand-md bg-blush text-burgundy",

                iconSizes[size]
              )}
            >
              <FileImage
                className="h-5 w-5"
                aria-hidden="true"
              />
            </div>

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
                  <p className="mt-1 text-xs text-text-muted">
                    {formatFileSize(image.size)}
                  </p>
                )}

              {!showPreview &&
                showDimensions &&
                hasDimensions && (
                  <p className="mt-1 text-xs text-text-muted">
                    {image.width} × {image.height} px
                  </p>
                )}

              {!showPreview &&
                showPrimaryBadge &&
                isPrimary && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-medium text-gold-dark">
                    <Star
                      className="h-3 w-3 fill-current"
                      aria-hidden="true"
                    />

                    Primary image
                  </p>
                )}
            </div>
          </div>
        )}

        {/* Shared Upload Progress */}

        {showUploadDetails && (
          <ImageUploadProgress
            image={image}
            size={size}
            variant="minimal"
            showIcon={false}
            showFileName={false}
            showFileSize={false}
            showStatus={showStatus}
            showPercentage={showProgress}
            showProgressBar={showProgress}
            showSuccessProgress={false}
            showErrorMessage
            allowRemove={false}
            disabled={isDisabled}
            onUpload={
              !readOnly && onUpload
                ? () => onUpload(image.id)
                : undefined
            }
            onRetry={
              !readOnly && onRetry
                ? () => onRetry(image.id)
                : undefined
            }
            onCancel={
              !readOnly && onCancel
                ? () => onCancel(image.id)
                : undefined
            }
          />
        )}

        {/* Image Actions */}

        {!readOnly && hasActions && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-border-light pt-2.5">
            {canSetPrimary && (
              <button
                type="button"
                disabled={isDisabled || isPrimary}
                onClick={() =>
                  onSetPrimary?.(image.id)
                }
                aria-label={`Set ${image.name} as primary`}
                aria-pressed={isPrimary}
                title={
                  isPrimary
                    ? "Primary image"
                    : "Set as primary"
                }
                className={cn(
                  "flex h-8 w-8 items-center justify-center",
                  "rounded-brand-sm transition-colors hover:bg-blush",

                  isPrimary
                    ? "text-gold-dark"
                    : "text-text-muted",

                  "disabled:cursor-default"
                )}
              >
                <Star
                  className={cn(
                    "h-4 w-4",

                    isPrimary && "fill-current"
                  )}
                  aria-hidden="true"
                />
              </button>
            )}

            {canReplace && (
              <button
                type="button"
                disabled={isDisabled}
                onClick={() =>
                  onReplace?.(image.id)
                }
                title="Replace image"
                aria-label={`Replace ${image.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-brand-sm text-burgundy transition-colors hover:bg-blush disabled:opacity-40"
              >
                <RefreshCw
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>
            )}

            {canRemove && (
              <button
                type="button"
                disabled={isDisabled}
                onClick={() =>
                  onRemove?.(image.id)
                }
                title="Remove image"
                aria-label={`Remove ${image.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-brand-sm text-danger transition-colors hover:bg-danger-light disabled:opacity-40"
              >
                <Trash2
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </button>
            )}

            {actions}
          </div>
        )}
      </div>
    </div>
  );
}