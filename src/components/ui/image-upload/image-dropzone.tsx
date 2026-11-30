"use client";

import {
  useId,
  useRef,
  useState,
} from "react";

import type {
  ChangeEvent,
  DragEvent,
} from "react";

import {
  ImagePlus,
  ImageOff,
  Upload,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import type {
  ImageDropzoneProps,
  ImageUploadSize,
  ImageUploadVariant,
} from "./types";

import {
  DEFAULT_ACCEPTED_TYPES,
  DEFAULT_MAX_FILE_SIZE,
  formatFileSize,
  getAcceptedTypes,
  getAcceptedTypeLabels,
} from "./image-upload-utils";

/* =========================================
   Dropzone Sizes
========================================= */

const dropzoneSizes: Record<
  ImageUploadSize,
  string
> = {
  sm: "min-h-28 p-4",

  md: "min-h-44 p-6",

  lg: "min-h-60 p-8",
};

/* =========================================
   Icon Container Sizes
========================================= */

const iconContainerSizes: Record<
  ImageUploadSize,
  string
> = {
  sm: "h-10 w-10",

  md: "h-12 w-12",

  lg: "h-16 w-16",
};

/* =========================================
   Icon Sizes
========================================= */

const iconSizes: Record<
  ImageUploadSize,
  string
> = {
  sm: "h-5 w-5",

  md: "h-6 w-6",

  lg: "h-8 w-8",
};

/* =========================================
   Dropzone Variants
========================================= */

const dropzoneVariants: Record<
  ImageUploadVariant,
  string
> = {
  default: "w-full",

  compact: "w-full min-h-24 p-3",

  avatar:
    "mx-auto aspect-square w-full max-w-48 rounded-full p-4",

  banner: "w-full min-h-40",
};

/* =========================================
   Image Dropzone Component
========================================= */

export function ImageDropzone({
  onFilesSelected,

  multiple = false,

  acceptedTypes = DEFAULT_ACCEPTED_TYPES,

  maxFileSize = DEFAULT_MAX_FILE_SIZE,

  disabled = false,

  readOnly = false,

  isLoading = false,

  hasError = false,

  isFull = false,

  remainingSlots,

  size = "md",

  variant = "default",

  title,

  description,

  browseText = "Browse Files",

  loadingText = "Validating images...",

  disabledText = "Upload unavailable",

  fullText = "Maximum images reached",

  showIcon = true,

  showBrowseButton = true,

  showFileRequirements = true,

  showRemainingSlots = true,

  inputId,

  ariaLabel,

  ariaDescribedBy,

  children,

  className,
}: ImageDropzoneProps) {
  /* =========================================
     References and State
  ========================================= */

  const generatedId = useId();

  const resolvedInputId =
    inputId ?? generatedId;

  const inputRef =
    useRef<HTMLInputElement>(null);

  const dragDepthRef = useRef(0);

  const [isDragging, setIsDragging] =
    useState(false);

  /* =========================================
     Derived State
  ========================================= */

  const isUnavailable =
    disabled ||
    readOnly ||
    isLoading ||
    isFull;

  const isActiveDrag =
    isDragging && !isUnavailable;

  const resolvedTitle =
    isLoading
      ? loadingText
      : isFull
        ? fullText
        : disabled || readOnly
          ? disabledText
          : isActiveDrag
            ? multiple
              ? "Drop your images here"
              : "Drop your image here"
            : title ??
              (
                variant === "avatar"
                  ? "Upload photo"
                  : multiple
                    ? "Drag and drop multiple images"
                    : "Drag and drop your image here"
              );

  const resolvedDescription =
    isFull
      ? "Remove an image before adding another."
      : isLoading
        ? "Checking selected files."
        : disabled || readOnly
          ? "Image selection is currently unavailable."
          : description ??
            (
              multiple
                ? "or select images from your device"
                : "or select an image from your device"
            );

  /* =========================================
     Resolve Status Icon
  ========================================= */

  const StatusIcon =
    isLoading
      ? LoaderCircle
      : isFull
        ? CheckCircle2
        : disabled || readOnly
          ? ImageOff
          : hasError
            ? AlertCircle
            : isActiveDrag
              ? Upload
              : ImagePlus;

  /* =========================================
     Process Selected Files
  ========================================= */

  async function processFiles(
    files: File[]
  ) {
    if (
      isUnavailable ||
      files.length === 0
    ) {
      return;
    }

    const selectedFiles =
      multiple
        ? files
        : files.slice(0, 1);

    await onFilesSelected(selectedFiles);
  }

  /* =========================================
     Open File Browser
  ========================================= */

  function openFileBrowser() {
    if (isUnavailable) {
      return;
    }

    inputRef.current?.click();
  }

  /* =========================================
     File Input Change
  ========================================= */

  async function handleInputChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(
      event.currentTarget.files ?? []
    );

    event.currentTarget.value = "";

    await processFiles(files);
  }

  /* =========================================
     Drag Enter
  ========================================= */

  function handleDragEnter(
    event: DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();

    event.stopPropagation();

    if (
      isUnavailable ||
      !event.dataTransfer.types.includes(
        "Files"
      )
    ) {
      return;
    }

    dragDepthRef.current += 1;

    setIsDragging(true);
  }

  /* =========================================
     Drag Over
  ========================================= */

  function handleDragOver(
    event: DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();

    event.stopPropagation();

    const containsFiles =
      event.dataTransfer.types.includes(
        "Files"
      );

    event.dataTransfer.dropEffect =
      !isUnavailable && containsFiles
        ? "copy"
        : "none";
  }

  /* =========================================
     Drag Leave
  ========================================= */

  function handleDragLeave(
    event: DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();

    event.stopPropagation();

    dragDepthRef.current = Math.max(
      0,
      dragDepthRef.current - 1
    );

    if (dragDepthRef.current === 0) {
      setIsDragging(false);
    }
  }

  /* =========================================
     Drop Files
  ========================================= */

  async function handleDrop(
    event: DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();

    event.stopPropagation();

    dragDepthRef.current = 0;

    setIsDragging(false);

    if (isUnavailable) {
      return;
    }

    const files = Array.from(
      event.dataTransfer.files
    );

    await processFiles(files);
  }

  /* =========================================
     Component
  ========================================= */

  return (
    <div
      role="group"
      aria-label={
        ariaLabel ??
        (
          multiple
            ? "Multiple image upload"
            : "Image upload"
        )
      }
      aria-describedby={ariaDescribedBy}
      aria-busy={isLoading}
      aria-disabled={isUnavailable}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "relative flex flex-col",
        "items-center justify-center",
        "rounded-brand-lg",
        "border-2 border-dashed border-gold",
        "bg-white text-center",
        "transition-colors duration-200",

        dropzoneSizes[size],

        dropzoneVariants[variant],

        isActiveDrag &&
          "border-burgundy bg-blush/40",

        hasError &&
          "border-danger bg-danger-light/20",

        isLoading &&
          "cursor-wait",

        isFull &&
          "bg-surface-muted",

        (disabled || readOnly) &&
          "cursor-not-allowed bg-surface-muted opacity-60",

        className
      )}
    >
      {/* Hidden File Input */}

      <input
        ref={inputRef}
        id={resolvedInputId}
        type="file"
        multiple={multiple}
        accept={getAcceptedTypes(
          acceptedTypes
        )}
        disabled={isUnavailable}
        aria-label={
          ariaLabel ??
          (
            multiple
              ? "Select images"
              : "Select image"
          )
        }
        aria-describedby={
          ariaDescribedBy
        }
        aria-invalid={hasError}
        className="hidden"
        onChange={handleInputChange}
      />

      {/* Custom or Default Content */}

      {children ?? (
        <>
          {/* Status Icon */}

          {showIcon && (
            <div
              className={cn(
                "mb-3 flex shrink-0",
                "items-center justify-center",
                "rounded-full bg-blush",
                "text-burgundy",

                iconContainerSizes[size],

                hasError &&
                  "bg-danger-light text-danger",

                isFull &&
                  "bg-success-light text-success",

                (disabled || readOnly) &&
                  "bg-surface-muted text-text-muted"
              )}
            >
              <StatusIcon
                className={cn(
                  iconSizes[size],

                  isLoading &&
                    "animate-spin"
                )}
                aria-hidden="true"
              />
            </div>
          )}

          {/* Upload Title */}

          <p
            role="status"
            className={cn(
              "font-medium text-text-primary",

              size === "sm"
                ? "text-xs"
                : "text-sm",

              isActiveDrag &&
                "text-burgundy",

              hasError &&
                "text-danger"
            )}
          >
            {resolvedTitle}
          </p>

          {/* Upload Description */}

          {variant !== "avatar" && (
            <p className="mt-1 text-xs text-text-muted">
              {resolvedDescription}
            </p>
          )}
        </>
      )}

      {/* Browse Files Button */}

      {showBrowseButton && !readOnly && (
        <Button
          type="button"
          size="sm"
          disabled={isUnavailable}
          onClick={openFileBrowser}
          aria-describedby={
            ariaDescribedBy
          }
          className="mt-3"
        >
          {isLoading ? (
            <LoaderCircle
              className="h-4 w-4 animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Upload
              className="h-4 w-4"
              aria-hidden="true"
            />
          )}

          {isLoading
            ? "Validating..."
            : browseText}
        </Button>
      )}

      {/* File Requirements */}

      {showFileRequirements && (
        <p className="mt-3 text-xs text-text-muted">
          {getAcceptedTypeLabels(
            acceptedTypes
          )}

          {" · "}

          Max {formatFileSize(
            maxFileSize
          )}

          {multiple && " per image"}
        </p>
      )}

      {/* Remaining Image Slots */}

      {multiple &&
        showRemainingSlots &&
        remainingSlots !== undefined && (
          <p
            className={cn(
              "mt-1 text-xs font-medium",

              remainingSlots > 0
                ? "text-burgundy"
                : "text-warning"
            )}
          >
            {remainingSlots > 0
              ? `${remainingSlots} image slot${remainingSlots === 1 ? "" : "s"} remaining`
              : "No remaining image slots"}
          </p>
        )}
    </div>
  );
}