"use client";

import { useState } from "react";

import type { DragEvent } from "react";

import {
  Images,
  GripVertical,
  ArrowLeft,
  ArrowRight,
  Info,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { ImagePreview } from "./image-preview";

import type {
  ImageGalleryProps,
} from "./types";

import {
  reorderImages,
} from "./image-upload-utils";

/* =========================================
   Responsive Gallery Columns
========================================= */

const galleryColumns: Record<
  2 | 3 | 4 | 5 | 6,
  string
> = {
  2: "grid-cols-1 sm:grid-cols-2",

  3: "grid-cols-2 md:grid-cols-3",

  4: "grid-cols-2 md:grid-cols-3 xl:grid-cols-4",

  5: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",

  6: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6",
};

/* =========================================
   Drag Data Type
========================================= */

const IMAGE_DRAG_TYPE =
  "application/x-crumbelle-image";

/* =========================================
   Image Gallery Component
========================================= */

export function ImageGallery({
  images,

  columns = 3,

  size = "sm",

  aspectRatio = "square",

  showPreview = true,

  showFileName = true,

  showFileSize = true,

  showDimensions = true,

  showProgress = true,

  showStatus = true,

  showPrimaryBadge = true,

  showImageCount = false,

  showReorderInstructions = true,

  allowReorder = true,

  allowRemove = true,

  allowReplace = true,

  allowPrimarySelection = true,

  disabled = false,

  readOnly = false,

  isValidating = false,

  emptyMessage = "No images available.",

  onReorder,

  onRemove,

  onReplace,

  onSetPrimary,

  onUpload,

  onRetry,

  onCancel,

  trailingContent,

  className,
}: ImageGalleryProps) {
  /* =========================================
     Drag State
  ========================================= */

  const [
    draggedImageId,
    setDraggedImageId,
  ] = useState<string | null>(null);

  const [
    dragOverImageId,
    setDragOverImageId,
  ] = useState<string | null>(null);

  const [
    announcement,
    setAnnouncement,
  ] = useState("");

  /* =========================================
     Derived State
  ========================================= */

  const imageCount =
    images.length;

  const isDisabled =
    disabled || readOnly;

  const isLocked =
    isDisabled || isValidating;

  const canReorder =
    allowReorder &&
    !isLocked &&
    imageCount > 1 &&
    Boolean(onReorder);

  /* =========================================
     Move Image
  ========================================= */

  function moveImage(
    fromIndex: number,
    toIndex: number
  ) {
    if (
      !canReorder ||
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= imageCount ||
      toIndex >= imageCount
    ) {
      return;
    }

    const image =
      images[fromIndex];

    const nextImages =
      reorderImages(
        images,
        fromIndex,
        toIndex
      );

    onReorder?.(nextImages);

    setAnnouncement(
      `${image.name} moved to position ${
        toIndex + 1
      } of ${imageCount}.`
    );
  }

  /* =========================================
     Drag Start
  ========================================= */

  function handleDragStart(
    event: DragEvent<HTMLDivElement>,
    imageId: string
  ) {
    if (!canReorder) {
      event.preventDefault();

      return;
    }

    event.stopPropagation();

    event.dataTransfer.effectAllowed =
      "move";

    event.dataTransfer.setData(
      IMAGE_DRAG_TYPE,
      imageId
    );

    setDraggedImageId(imageId);
  }

  /* =========================================
     Drag Over
  ========================================= */

  function handleDragOver(
    event: DragEvent<HTMLDivElement>,
    imageId: string
  ) {
    if (
      !canReorder ||
      !draggedImageId ||
      draggedImageId === imageId ||
      !event.dataTransfer.types.includes(
        IMAGE_DRAG_TYPE
      )
    ) {
      return;
    }

    event.preventDefault();

    event.stopPropagation();

    event.dataTransfer.dropEffect =
      "move";

    setDragOverImageId(imageId);
  }

  /* =========================================
     Drag Leave
  ========================================= */

  function handleDragLeave(
    event: DragEvent<HTMLDivElement>,
    imageId: string
  ) {
    const relatedTarget =
      event.relatedTarget;

    if (
      relatedTarget instanceof Node &&
      event.currentTarget.contains(
        relatedTarget
      )
    ) {
      return;
    }

    setDragOverImageId(
      (current) =>
        current === imageId
          ? null
          : current
    );
  }

  /* =========================================
     Reset Drag State
  ========================================= */

  function resetDragState() {
    setDraggedImageId(null);

    setDragOverImageId(null);
  }

  /* =========================================
     Drop Image
  ========================================= */

  function handleDrop(
    event: DragEvent<HTMLDivElement>,
    targetImageId: string
  ) {
    if (
      !event.dataTransfer.types.includes(
        IMAGE_DRAG_TYPE
      )
    ) {
      return;
    }

    event.preventDefault();

    event.stopPropagation();

    const sourceImageId =
      event.dataTransfer.getData(
        IMAGE_DRAG_TYPE
      );

    if (
      canReorder &&
      sourceImageId &&
      sourceImageId === draggedImageId
    ) {
      const fromIndex =
        images.findIndex(
          (image) =>
            image.id === sourceImageId
        );

      const toIndex =
        images.findIndex(
          (image) =>
            image.id === targetImageId
        );

      moveImage(
        fromIndex,
        toIndex
      );
    }

    resetDragState();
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
      role="group"
      aria-label="Image gallery"
    >
      {/* Image Count */}

      {showImageCount && (
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-sm font-medium text-text-primary">
            <Images
              className="h-4 w-4 text-burgundy"
              aria-hidden="true"
            />

            Image Gallery
          </span>

          <span className="rounded-full bg-blush px-3 py-1 text-xs font-medium text-burgundy">
            {imageCount}{" "}
            {imageCount === 1
              ? "image"
              : "images"}
          </span>
        </div>
      )}

      {/* Accessible Reorder Announcement */}

      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announcement}
      </div>

      {/* Empty Gallery */}

      {imageCount === 0 &&
        !trailingContent && (
          <div className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-brand-lg border border-dashed border-border bg-surface-muted p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blush text-burgundy">
              <Images
                className="h-6 w-6"
                aria-hidden="true"
              />
            </div>

            <p className="text-sm text-text-muted">
              {emptyMessage}
            </p>
          </div>
        )}

      {/* Gallery Grid */}

      {(imageCount > 0 ||
        trailingContent) && (
        <div
          className={cn(
            "grid items-start gap-3",

            galleryColumns[columns]
          )}
        >
          {images.map(
            (image, index) => (
              <div
                key={image.id}
                className={cn(
                  "relative min-w-0",
                  "rounded-brand-lg",
                  "transition-all duration-200",

                  draggedImageId ===
                    image.id &&
                    "opacity-40",

                  dragOverImageId ===
                    image.id &&
                    "ring-2 ring-burgundy ring-offset-2"
                )}
                onDragOver={(event) =>
                  handleDragOver(
                    event,
                    image.id
                  )
                }
                onDragLeave={(event) =>
                  handleDragLeave(
                    event,
                    image.id
                  )
                }
                onDrop={(event) =>
                  handleDrop(
                    event,
                    image.id
                  )
                }
              >
                <ImagePreview
                  image={image}
                  size={size}
                  aspectRatio={
                    aspectRatio
                  }
                  showPreview={
                    showPreview
                  }
                  showFileName={
                    showFileName
                  }
                  showFileSize={
                    showFileSize
                  }
                  showDimensions={
                    showDimensions
                  }
                  showProgress={
                    showProgress
                  }
                  showStatus={
                    showStatus
                  }
                  showPrimaryBadge={
                    showPrimaryBadge &&
                    allowPrimarySelection
                  }
                  allowRemove={
                    allowRemove
                  }
                  allowReplace={
                    allowReplace
                  }
                  allowPrimarySelection={
                    allowPrimarySelection
                  }
                  disabled={
                    disabled
                  }
                  readOnly={
                    readOnly
                  }
                  onRemove={
                    isLocked
                      ? undefined
                      : onRemove
                  }
                  onReplace={
                    isLocked
                      ? undefined
                      : onReplace
                  }
                  onSetPrimary={
                    isLocked
                      ? undefined
                      : onSetPrimary
                  }
                  onUpload={
                    isLocked
                      ? undefined
                      : onUpload
                  }
                  onRetry={
                    isLocked
                      ? undefined
                      : onRetry
                  }
                  onCancel={
                    isDisabled
                      ? undefined
                      : onCancel
                  }

                  /* Drag Handle */

                  overlay={
                    canReorder &&
                    showPreview ? (
                      <div
                        draggable
                        onDragStart={(
                          event
                        ) =>
                          handleDragStart(
                            event,
                            image.id
                          )
                        }
                        onDragEnd={
                          resetDragState
                        }
                        title="Drag to reorder"
                        aria-hidden="true"
                        className="absolute bottom-2 right-2 flex h-8 w-8 cursor-grab items-center justify-center rounded-brand-sm bg-white/95 text-text-secondary shadow-brand-sm active:cursor-grabbing"
                      >
                        <GripVertical
                          className="h-4 w-4"
                        />
                      </div>
                    ) : undefined
                  }

                  /* Accessible Reorder Actions */

                  actions={
                    canReorder ? (
                      <>
                        <button
                          type="button"
                          disabled={
                            index === 0
                          }
                          onClick={() =>
                            moveImage(
                              index,
                              index - 1
                            )
                          }
                          aria-label={
                            `Move ${image.name} earlier`
                          }
                          title="Move previous"
                          className="flex h-8 w-8 items-center justify-center rounded-brand-sm text-text-muted transition-colors hover:bg-blush hover:text-burgundy disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowLeft
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          disabled={
                            index ===
                            imageCount - 1
                          }
                          onClick={() =>
                            moveImage(
                              index,
                              index + 1
                            )
                          }
                          aria-label={
                            `Move ${image.name} later`
                          }
                          title="Move next"
                          className="flex h-8 w-8 items-center justify-center rounded-brand-sm text-text-muted transition-colors hover:bg-blush hover:text-burgundy disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <ArrowRight
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                        </button>
                      </>
                    ) : undefined
                  }
                />
              </div>
            )
          )}

          {/* Additional Gallery Tile */}

          {trailingContent}
        </div>
      )}

      {/* Reorder Instructions */}

      {canReorder &&
        showReorderInstructions && (
          <div className="flex items-start gap-2 rounded-brand-md bg-surface-muted p-3 text-xs text-text-muted">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
              aria-hidden="true"
            />

            <span>
              {showPreview
                ? "Drag the image handles or use the arrow buttons to rearrange your gallery."
                : "Use the arrow buttons to rearrange your gallery."}
            </span>
          </div>
        )}
    </div>
  );
}