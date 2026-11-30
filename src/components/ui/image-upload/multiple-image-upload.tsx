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
  ImagePlus,
  Upload,
  Trash2,
  X,
  LoaderCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import { useImageUpload } from "@/hooks/use-image-upload";

import { ImageDropzone } from "./image-dropzone";

import { ImageGallery } from "./image-gallery";

import type {
  ImageUploadItem,
  MultipleImageUploadProps,
} from "./types";

import {
  DEFAULT_ACCEPTED_TYPES,
  DEFAULT_MAX_FILE_SIZE,
  DEFAULT_MAX_FILES,
  getAcceptedTypes,
  normalizeUploadProgress,
  reorderImages as reorderImageItems,
} from "./image-upload-utils";

/* =========================================
   Multiple Image Upload
========================================= */

export function MultipleImageUpload({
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
  aspectRatio = "square",
  validation,
  showPreview = true,
  showFileName = true,
  showFileSize = true,
  showProgress = true,
  allowRemove = true,
  allowReplace = true,
  autoUpload = false,
  uploadHandler,
  maxFiles,
  columns = 3,
  allowReorder = true,
  allowPrimarySelection = true,
  showImageCount = true,
  onValidationError,
  onUploadStart,
  onUploadComplete,
  onUploadError,
  placeholder,
  className,
}: MultipleImageUploadProps) {
  /* =========================================
     References
  ========================================= */

  const inputId = useId();

  const descriptionId = `${inputId}-description`;

  const helperId = `${inputId}-helper`;

  const errorId = `${inputId}-error`;

  const addInputRef =
    useRef<HTMLInputElement>(null);

  const replaceInputRef =
    useRef<HTMLInputElement>(null);

  const replaceImageIdRef =
    useRef<string | null>(null);

  /* =========================================
     Configuration
  ========================================= */

  const acceptedTypes =
    validation?.acceptedTypes ??
    DEFAULT_ACCEPTED_TYPES;

  const maxFileSize =
    validation?.maxFileSize ??
    DEFAULT_MAX_FILE_SIZE;

  const requestedMaxFiles =
    maxFiles ??
    validation?.maxFiles ??
    DEFAULT_MAX_FILES;

  const resolvedMaxFiles =
    Number.isFinite(requestedMaxFiles)
      ? Math.max(
          1,
          Math.floor(requestedMaxFiles)
        )
      : DEFAULT_MAX_FILES;

  /* =========================================
     Shared Upload Hook
  ========================================= */

  const {
    images,
    errors,
    imageCount,
    remainingSlots,
    pendingImages,
    uploadingImages,
    uploadedImages,
    failedImages,
    totalProgress,
    isValidating,
    isUploading,
    canAddMore,
    addImages,
    replaceImage,
    removeImage,
    clearImages,
    uploadImage,
    uploadAll,
    retryUpload,
    cancelUpload,
    cancelAllUploads,
    reorderImages,
    setPrimaryImage,
  } = useImageUpload({
    value,
    defaultValue,

    validation: {
      ...validation,
      maxFiles: resolvedMaxFiles,
    },

    maxFiles: resolvedMaxFiles,

    disabled,
    readOnly,
    autoUpload,
    uploadHandler,
    onChange,
    onValidationError,
    onUploadStart,
    onUploadComplete,
    onUploadError,
  });

  /* =========================================
     Derived State
  ========================================= */

  const isDisabled = disabled || readOnly;

  const hasError =
    Boolean(error) ||
    errors.length > 0;

  const progress =
    normalizeUploadProgress(totalProgress);

  const describedBy = [
    description ? descriptionId : null,
    helperText ? helperId : null,
    hasError ? errorId : null,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  /* =========================================
     Add Images
  ========================================= */

  async function handleFiles(files: File[]) {
    if (
      isDisabled ||
      isValidating ||
      !canAddMore ||
      files.length === 0
    ) {
      return;
    }

    await addImages(files);
  }

  function openAddBrowser() {
    if (
      isDisabled ||
      isValidating ||
      !canAddMore
    ) {
      return;
    }

    addInputRef.current?.click();
  }

  async function handleAddInput(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(
      event.currentTarget.files ?? []
    );

    event.currentTarget.value = "";

    await handleFiles(files);
  }

  /* =========================================
     Replace Image
  ========================================= */

  function openReplaceBrowser(imageId: string) {
    if (
      isDisabled ||
      isValidating ||
      !allowReplace
    ) {
      return;
    }

    const image = images.find(
      (item) => item.id === imageId
    );

    if (
      !image ||
      image.status === "uploading"
    ) {
      return;
    }

    replaceImageIdRef.current = imageId;

    replaceInputRef.current?.click();
  }

  async function handleReplaceInput(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file =
      event.currentTarget.files?.[0];

    const imageId =
      replaceImageIdRef.current;

    event.currentTarget.value = "";

    replaceImageIdRef.current = null;

    if (
      !file ||
      !imageId ||
      isDisabled ||
      isValidating ||
      !allowReplace
    ) {
      return;
    }

    await replaceImage(imageId, file);
  }

  /* =========================================
     Gallery Reordering

     The gallery returns the reordered array.
     The hook accepts source and target indexes.
  ========================================= */

  function handleGalleryReorder(
    nextImages: ImageUploadItem[]
  ) {
    if (
      isDisabled ||
      isValidating ||
      !allowReorder ||
      nextImages.length !== images.length
    ) {
      return;
    }

    const nextIds = nextImages.map(
      (image) => image.id
    );

    const unchanged = images.every(
      (image, index) =>
        image.id === nextIds[index]
    );

    if (unchanged) {
      return;
    }

    for (
      let fromIndex = 0;
      fromIndex < images.length;
      fromIndex++
    ) {
      const toIndex = nextIds.indexOf(
        images[fromIndex].id
      );

      if (
        toIndex < 0 ||
        fromIndex === toIndex
      ) {
        continue;
      }

      const candidate = reorderImageItems(
        images,
        fromIndex,
        toIndex
      );

      const matches = candidate.every(
        (image, index) =>
          image.id === nextIds[index]
      );

      if (matches) {
        reorderImages(
          fromIndex,
          toIndex
        );

        return;
      }
    }
  }

  /* =========================================
     Component
  ========================================= */

  return (
    <div
      className={cn(
        "w-full space-y-3",

        className
      )}
    >
      {/* Header */}

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          {label && (
            <label
              htmlFor={
                readOnly
                  ? inputId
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

          {description && (
            <p
              id={descriptionId}
              className="mt-1 text-xs text-text-muted"
            >
              {description}
            </p>
          )}
        </div>

        {showImageCount && (
          <span className="rounded-full bg-blush px-3 py-1 text-xs font-medium text-burgundy">
            {imageCount} / {resolvedMaxFiles} images
          </span>
        )}
      </div>

      {/* Additional Image Input */}

      <input
        ref={addInputRef}
        id={inputId}
        type="file"
        multiple
        accept={getAcceptedTypes(acceptedTypes)}
        disabled={
          isDisabled ||
          isValidating ||
          !canAddMore
        }
        aria-label="Add images"
        aria-describedby={describedBy}
        className="hidden"
        onChange={handleAddInput}
      />

      {/* Replacement Input */}

      <input
        ref={replaceInputRef}
        type="file"
        accept={getAcceptedTypes(acceptedTypes)}
        disabled={
          isDisabled ||
          isValidating ||
          !allowReplace
        }
        aria-label="Replace gallery image"
        aria-describedby={describedBy}
        className="hidden"
        onChange={handleReplaceInput}
      />

      {/* Shared Dropzone */}

      {!readOnly && (
        <ImageDropzone
          inputId={`${inputId}-dropzone`}
          onFilesSelected={handleFiles}
          multiple
          acceptedTypes={acceptedTypes}
          maxFileSize={maxFileSize}
          disabled={disabled}
          isLoading={isValidating}
          hasError={hasError}
          isFull={remainingSlots === 0}
          remainingSlots={remainingSlots}
          size={size}
          variant={variant}
          ariaLabel={label ?? "Select images"}
          ariaDescribedBy={describedBy}
          className={cn(
            imageCount > 0 &&
              "min-h-28 p-4"
          )}
        >
          {placeholder}
        </ImageDropzone>
      )}

      {/* Shared Image Gallery */}

      {(imageCount > 0 || readOnly) && (
        <ImageGallery
          images={images}
          columns={columns}
          size={size}
          aspectRatio={aspectRatio}
          showPreview={showPreview}
          showFileName={showFileName}
          showFileSize={showFileSize}
          showProgress={showProgress}
          showPrimaryBadge={allowPrimarySelection}
          showImageCount={false}
          allowReorder={allowReorder}
          allowRemove={allowRemove}
          allowReplace={allowReplace}
          allowPrimarySelection={allowPrimarySelection}
          disabled={disabled}
          readOnly={readOnly}
          isValidating={isValidating}
          onReorder={handleGalleryReorder}
          onRemove={removeImage}
          onReplace={openReplaceBrowser}
          onSetPrimary={setPrimaryImage}
          onUpload={
            uploadHandler
              ? uploadImage
              : undefined
          }
          onRetry={
            uploadHandler
              ? retryUpload
              : undefined
          }
          onCancel={cancelUpload}
          trailingContent={
            !readOnly &&
            canAddMore &&
            imageCount > 0 ? (
              <button
                type="button"
                disabled={
                  isDisabled ||
                  isValidating
                }
                onClick={openAddBrowser}
                className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-brand-lg border-2 border-dashed border-gold bg-white p-4 text-burgundy transition-colors hover:bg-blush/30 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ImagePlus
                  className="h-7 w-7"
                  aria-hidden="true"
                />

                <span className="text-sm font-medium">
                  Add Images
                </span>

                <span className="text-xs text-text-muted">
                  {remainingSlots} remaining
                </span>
              </button>
            ) : undefined
          }
        />
      )}

      {/* Overall Upload Progress */}

      {showProgress &&
        isUploading &&
        imageCount > 0 && (
          <div className="space-y-2 rounded-brand-lg border border-border bg-white p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-medium text-text-primary">
                <LoaderCircle
                  className="h-4 w-4 animate-spin text-burgundy"
                  aria-hidden="true"
                />

                Uploading images...
              </span>

              <span className="text-xs font-semibold text-burgundy">
                {progress}%
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Overall image upload progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="h-2 overflow-hidden rounded-full bg-blush"
            >
              <div
                className="h-full rounded-full bg-burgundy transition-all duration-300 motion-reduce:transition-none"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-text-muted">
              <span>
                {uploadedImages.length} uploaded
              </span>

              <span>
                {uploadingImages.length} uploading
              </span>

              <span>
                {pendingImages.length} pending
              </span>

              {failedImages.length > 0 && (
                <span className="text-danger">
                  {failedImages.length} failed
                </span>
              )}
            </div>
          </div>
        )}

      {/* Bulk Upload Actions */}

      {!readOnly && imageCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {uploadHandler &&
            pendingImages.length > 0 && (
              <Button
                type="button"
                size="sm"
                disabled={
                  disabled ||
                  isValidating ||
                  isUploading
                }
                onClick={() => {
                  void uploadAll();
                }}
              >
                <Upload
                  className="h-4 w-4"
                  aria-hidden="true"
                />

                Upload All
              </Button>
            )}

          {isUploading && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={disabled}
              onClick={() => {
                cancelAllUploads();
              }}
            >
              <X
                className="h-4 w-4"
                aria-hidden="true"
              />

              Cancel All
            </Button>
          )}

          {allowRemove && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={
                disabled ||
                isValidating
              }
              onClick={() => {
                clearImages();
              }}
              className="text-danger hover:bg-danger-light hover:text-danger"
            >
              <Trash2
                className="h-4 w-4"
                aria-hidden="true"
              />

              Clear All
            </Button>
          )}
        </div>
      )}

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

              <span>
                {item.fileName
                  ? `${item.fileName}: `
                  : ""}

                {item.message}
              </span>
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