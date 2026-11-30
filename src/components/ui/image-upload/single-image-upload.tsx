"use client";

import {
  useId,
  useRef,
} from "react";

import type {
  ChangeEvent,
} from "react";

import {
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { useImageUpload } from "@/hooks/use-image-upload";

import { ImageDropzone } from "./image-dropzone";

import { ImagePreview } from "./image-preview";

import type {
  SingleImageUploadProps,
  ImageUploadVariant,
} from "./types";

import {
  DEFAULT_ACCEPTED_TYPES,
  DEFAULT_MAX_FILE_SIZE,
  getAcceptedTypes,
} from "./image-upload-utils";

/* =========================================
   Upload Variants
========================================= */

const uploadVariants: Record<
  ImageUploadVariant,
  string
> = {
  default: "w-full",

  compact: "w-full max-w-sm",

  avatar: "mx-auto w-full max-w-48",

  banner: "w-full",
};

/* =========================================
   Single Image Upload
========================================= */

export function SingleImageUpload({
  value,
  defaultValue,
  onChange,
  label,
  description,
  helperText,
  error,
  required = false,
  disabled = false,
  readOnly = false,
  size = "md",
  variant = "default",
  aspectRatio,
  validation,
  showPreview = true,
  showFileName = true,
  showFileSize = true,
  showProgress = true,
  allowRemove = true,
  allowReplace = true,
  autoUpload = false,
  uploadHandler,
  onValidationError,
  onUploadStart,
  onUploadComplete,
  onUploadError,
  placeholder,
  className,
}: SingleImageUploadProps) {
  /* =========================================
     References
  ========================================= */

  const inputId = useId();

  const descriptionId = `${inputId}-description`;

  const helperId = `${inputId}-helper`;

  const errorId = `${inputId}-error`;

  const replaceInputRef =
    useRef<HTMLInputElement>(null);

  /* =========================================
     Configuration
  ========================================= */

  const acceptedTypes =
    validation?.acceptedTypes ??
    DEFAULT_ACCEPTED_TYPES;

  const maxFileSize =
    validation?.maxFileSize ??
    DEFAULT_MAX_FILE_SIZE;

  const resolvedAspectRatio =
    aspectRatio ??
    (
      variant === "avatar"
        ? "square"
        : variant === "banner"
          ? "wide"
          : "landscape"
    );

  /* =========================================
     Shared Upload Hook
  ========================================= */

  const {
    images,
    errors,
    isValidating,
    isUploading,
    addImages,
    replaceImage,
    removeImage,
    uploadImage,
    retryUpload,
    cancelUpload,
  } = useImageUpload({
    value:
      value === undefined
        ? undefined
        : value
          ? [value]
          : [],

    defaultValue:
      defaultValue
        ? [defaultValue]
        : [],

    validation: {
      ...validation,
      maxFiles: 1,
    },

    maxFiles: 1,

    disabled,
    readOnly,
    autoUpload,
    uploadHandler,

    onChange: (nextImages) =>
      onChange?.(nextImages[0] ?? null),

    onValidationError,
    onUploadStart,
    onUploadComplete,
    onUploadError,
  });

  /* =========================================
     Derived State
  ========================================= */

  const image = images[0] ?? null;

  const isDisabled = disabled || readOnly;

  const hasError =
    Boolean(error) ||
    errors.length > 0;

  const describedBy = [
    description ? descriptionId : null,
    helperText ? helperId : null,
    hasError ? errorId : null,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  /* =========================================
     Select or Replace Image
  ========================================= */

  async function handleFiles(files: File[]) {
    if (
      isDisabled ||
      isValidating ||
      isUploading ||
      files.length === 0
    ) {
      return;
    }

    if (image) {
      if (!allowReplace) {
        return;
      }

      await replaceImage(
        image.id,
        files[0]
      );

      return;
    }

    await addImages([files[0]]);
  }

  /* =========================================
     Replacement Input
  ========================================= */

  function openReplaceBrowser() {
    if (
      isDisabled ||
      isValidating ||
      isUploading ||
      !allowReplace
    ) {
      return;
    }

    replaceInputRef.current?.click();
  }

  async function handleReplaceInput(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(
      event.currentTarget.files ?? []
    );

    event.currentTarget.value = "";

    await handleFiles(files);
  }

  /* =========================================
     Component
  ========================================= */

  return (
    <div
      className={cn(
        "w-full space-y-2",

        className
      )}
    >
      {/* Label */}

      {label && (
        <label
          htmlFor={
            image
              ? `${inputId}-replace`
              : `${inputId}-dropzone`
          }
          className="block text-sm font-medium text-text-primary"
        >
          {label}

          {required && (
            <span className="ml-1 text-danger">
              *
            </span>
          )}
        </label>
      )}

      {/* Description */}

      {description && (
        <p
          id={descriptionId}
          className="text-xs text-text-muted"
        >
          {description}
        </p>
      )}

      {/* Replacement File Input */}

      <input
        ref={replaceInputRef}
        id={`${inputId}-replace`}
        type="file"
        accept={getAcceptedTypes(acceptedTypes)}
        disabled={
          isDisabled ||
          isValidating ||
          isUploading ||
          !allowReplace
        }
        aria-label="Replace image"
        aria-describedby={describedBy}
        className="hidden"
        onChange={handleReplaceInput}
      />

      {/* Upload Container */}

      <div
        className={cn(
          uploadVariants[variant]
        )}
      >
        {!image ? (
          <ImageDropzone
            inputId={`${inputId}-dropzone`}
            onFilesSelected={handleFiles}
            acceptedTypes={acceptedTypes}
            maxFileSize={maxFileSize}
            disabled={disabled}
            readOnly={readOnly}
            isLoading={isValidating}
            hasError={hasError}
            size={size}
            variant={variant}
            loadingText="Validating image..."
            ariaLabel={label ?? "Select image"}
            ariaDescribedBy={describedBy}
          >
            {placeholder}
          </ImageDropzone>
        ) : (
          <ImagePreview
            image={image}
            size={size}
            aspectRatio={resolvedAspectRatio}
            showPreview={showPreview}
            showFileName={showFileName}
            showFileSize={showFileSize}
            showProgress={showProgress}
            showPrimaryBadge={false}
            allowRemove={allowRemove}
            allowReplace={allowReplace}
            disabled={disabled}
            readOnly={readOnly}
            onRemove={
              isValidating
                ? undefined
                : removeImage
            }
            onReplace={
              isValidating
                ? undefined
                : openReplaceBrowser
            }
            onUpload={
              uploadHandler &&
              !isValidating
                ? uploadImage
                : undefined
            }
            onRetry={
              uploadHandler &&
              !isValidating
                ? retryUpload
                : undefined
            }
            onCancel={cancelUpload}
            imageClassName={
              variant === "avatar"
                ? "rounded-full"
                : undefined
            }
            overlay={
              isValidating ? (
                <div
                  role="status"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/85 text-burgundy"
                >
                  <LoaderCircle
                    className="h-6 w-6 animate-spin"
                    aria-hidden="true"
                  />

                  <span className="text-xs font-medium">
                    Validating image...
                  </span>
                </div>
              ) : undefined
            }
          />
        )}
      </div>

      {/* Validation Errors */}

      {hasError && (
        <div
          id={errorId}
          role="alert"
          className="space-y-1 rounded-brand-md bg-danger-light p-3 text-xs text-danger"
        >
          {error && (
            <p className="flex items-start gap-2">
              <AlertCircle
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />

              {error}
            </p>
          )}

          {errors.map((item, index) => (
            <p
              key={`${item.code}-${index}`}
              className="flex items-start gap-2"
            >
              <AlertCircle
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />

              <span>{item.message}</span>
            </p>
          ))}
        </div>
      )}

      {/* Helper Text */}

      {helperText && (
        <p
          id={helperId}
          className="text-xs text-text-muted"
        >
          {helperText}
        </p>
      )}
    </div>
  );
}