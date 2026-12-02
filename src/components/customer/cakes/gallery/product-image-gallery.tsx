"use client";

import {
  useRef,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Skeleton } from "@/components/ui/skeleton";

import {
  ProductGalleryImage,
} from "./product-gallery-image";

import {
  ProductGalleryThumbnails,
} from "./product-gallery-thumbnails";

import {
  ProductGalleryLightbox,
} from "./product-gallery-lightbox";

import type {
  ProductImageGalleryProps,
  GalleryAspectRatio,
} from "./types";

/* =========================================
   Aspect Ratio Configuration
========================================= */

const aspectRatioClasses: Record<
  GalleryAspectRatio,
  string
> = {
  square: "aspect-square",

  portrait: "aspect-[3/4]",

  landscape: "aspect-[4/3]",
};

/* =========================================
   Normalize Image Index
========================================= */

function normalizeIndex(
  index: number,
  length: number
): number {
  if (length === 0) {
    return 0;
  }

  const validIndex =
    Number.isFinite(index)
      ? Math.floor(index)
      : 0;

  return Math.min(
    length - 1,
    Math.max(0, validIndex)
  );
}

/* =========================================
   Product Image Gallery
========================================= */

export function ProductImageGallery({
  images,

  productName = "Cake",

  initialIndex,

  activeIndex,

  aspectRatio = "square",

  thumbnailPosition = "bottom",

  showThumbnails = true,

  showNavigation = true,

  showCounter = true,

  showZoom = true,

  showFullscreen = true,

  enableSwipe = true,

  loop = true,

  isLoading = false,

  onImageChange,

  className,
}: ProductImageGalleryProps) {
  /* =========================================
     Gallery State
  ========================================= */

  const isControlled =
    activeIndex !== undefined;

  const [internalIndex, setInternalIndex] =
    useState(() => {
      const primaryIndex =
        images.findIndex(
          (image) => image.isPrimary
        );

      return normalizeIndex(
        initialIndex ??
          Math.max(0, primaryIndex),

        images.length
      );
    });

  const [zoomedImageId, setZoomedImageId] =
    useState<string | null>(null);

  const [isLightboxOpen, setIsLightboxOpen] =
    useState(false);

  const touchStartRef =
    useRef<{
      x: number;
      y: number;
    } | null>(null);

  const selectedIndex =
    normalizeIndex(
      isControlled
        ? activeIndex
        : internalIndex,

      images.length
    );

  const selectedImage =
    images[selectedIndex];

  const isZoomed =
    Boolean(selectedImage) &&
    zoomedImageId === selectedImage?.id;

  const hasMultipleImages =
    images.length > 1;

  const hasThumbnails =
    showThumbnails &&
    hasMultipleImages;

  const isVertical =
    thumbnailPosition === "left" &&
    hasThumbnails;

  /* =========================================
     Navigation State
  ========================================= */

  const canGoPrevious =
    hasMultipleImages &&
    (
      loop ||
      selectedIndex > 0
    );

  const canGoNext =
    hasMultipleImages &&
    (
      loop ||
      selectedIndex < images.length - 1
    );

  /* =========================================
     Select Image
  ========================================= */

  function selectImage(index: number) {
    const nextIndex =
      normalizeIndex(
        index,
        images.length
      );

    const nextImage =
      images[nextIndex];

    if (
      !nextImage ||
      nextIndex === selectedIndex
    ) {
      return;
    }

    setZoomedImageId(null);

    if (!isControlled) {
      setInternalIndex(nextIndex);
    }

    onImageChange?.(
      nextImage,
      nextIndex
    );
  }

  function goPrevious() {
    if (!canGoPrevious) {
      return;
    }

    selectImage(
      selectedIndex === 0
        ? images.length - 1
        : selectedIndex - 1
    );
  }

  function goNext() {
    if (!canGoNext) {
      return;
    }

    selectImage(
      selectedIndex === images.length - 1
        ? 0
        : selectedIndex + 1
    );
  }

  /* =========================================
     Loading State
  ========================================= */

  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading product images"
        className={cn(
          "space-y-3",
          className
        )}
      >
        <Skeleton
          variant="rounded"
          className={cn(
            "w-full rounded-brand-xl",

            aspectRatioClasses[aspectRatio]
          )}
        />

        {showThumbnails && (
          <div className="flex gap-2">
            {Array.from(
              { length: 4 },
              (_, index) => (
                <Skeleton
                  key={index}
                  variant="rounded"
                  className="h-16 w-16 sm:h-20 sm:w-20"
                />
              )
            )}
          </div>
        )}
      </div>
    );
  }

  /* =========================================
     Gallery Controls
  ========================================= */

  const controlClasses = cn(
    "inline-flex h-10 w-10",
    "items-center justify-center",
    "rounded-full bg-white/95",
    "text-burgundy shadow-brand-sm",
    "transition-colors hover:bg-blush",
    "disabled:cursor-not-allowed",
    "disabled:opacity-40",
    "motion-reduce:transition-none"
  );

  /* =========================================
     Main Gallery
  ========================================= */

  return (
    <section
      aria-label={`${productName} image gallery`}
      className={cn(
        "min-w-0",

        className
      )}
    >
      <div
        className={cn(
          "flex min-w-0 flex-col gap-3",

          isVertical &&
            "lg:flex-row"
        )}
      >
        {/* Vertical Thumbnails */}

        {isVertical && (
          <ProductGalleryThumbnails
            images={images}
            activeIndex={selectedIndex}
            position="left"
            onSelect={selectImage}
            className="order-2 lg:order-1"
          />
        )}

        {/* Main Image Container */}

        <div
          className={cn(
            "relative min-w-0 flex-1",

            isVertical &&
              "order-1 lg:order-2"
          )}
        >
          <div
            role="group"
            aria-label="Main product image"
            onTouchStart={(event) => {
              if (
                !enableSwipe ||
                isZoomed
              ) {
                return;
              }

              const touch =
                event.touches[0];

              if (touch) {
                touchStartRef.current = {
                  x: touch.clientX,

                  y: touch.clientY,
                };
              }
            }}
            onTouchCancel={() => {
              touchStartRef.current = null;
            }}
            onTouchEnd={(event) => {
              const start =
                touchStartRef.current;

              touchStartRef.current = null;

              if (
                !enableSwipe ||
                isZoomed ||
                !start
              ) {
                return;
              }

              const touch =
                event.changedTouches[0];

              if (!touch) {
                return;
              }

              const deltaX =
                touch.clientX - start.x;

              const deltaY =
                touch.clientY - start.y;

              if (
                Math.abs(deltaX) < 50 ||
                Math.abs(deltaX) <=
                  Math.abs(deltaY)
              ) {
                return;
              }

              if (deltaX < 0) {
                goNext();
              } else {
                goPrevious();
              }
            }}
            className={cn(
              "relative overflow-hidden",
              "rounded-brand-xl",
              "border border-border",
              "bg-surface-muted",

              aspectRatioClasses[aspectRatio],

              !isZoomed &&
                "touch-pan-y"
            )}
          >
            {/* Product Image */}

            <div
              className={cn(
                "absolute inset-0",

                isZoomed
                  ? "overflow-auto"
                  : "overflow-hidden"
              )}
            >
              <div
                className={cn(
                  "h-full w-full",

                  isZoomed &&
                    "min-h-[180%] min-w-[180%]"
                )}
              >
                <ProductGalleryImage
                  src={selectedImage?.url}
                  alt={
                    selectedImage?.alt ??
                    productName
                  }
                  priority
                />
              </div>
            </div>

            {/* Zoom and Fullscreen */}

            {selectedImage && (
              <div className="absolute right-3 top-3 z-10 flex gap-2">
                {showZoom && (
                  <button
                    type="button"
                    aria-label={
                      isZoomed
                        ? "Zoom out"
                        : "Zoom in"
                    }
                    aria-pressed={isZoomed}
                    onClick={() =>
                      setZoomedImageId(
                        isZoomed
                          ? null
                          : selectedImage.id
                      )
                    }
                    className={controlClasses}
                  >
                    {isZoomed ? (
                      <ZoomOut className="h-5 w-5" />
                    ) : (
                      <ZoomIn className="h-5 w-5" />
                    )}
                  </button>
                )}

                {showFullscreen && (
                  <button
                    type="button"
                    aria-label="Open fullscreen gallery"
                    onClick={() =>
                      setIsLightboxOpen(true)
                    }
                    className={controlClasses}
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            {/* Previous and Next Controls */}

            {showNavigation &&
              hasMultipleImages && (
                <>
                  <button
                    type="button"
                    aria-label="Previous product image"
                    disabled={!canGoPrevious}
                    onClick={goPrevious}
                    className={cn(
                      controlClasses,

                      "absolute left-3 top-1/2 z-10 -translate-y-1/2"
                    )}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    aria-label="Next product image"
                    disabled={!canGoNext}
                    onClick={goNext}
                    className={cn(
                      controlClasses,

                      "absolute right-3 top-1/2 z-10 -translate-y-1/2"
                    )}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

            {/* Image Counter */}

            {showCounter &&
              hasMultipleImages && (
                <span
                  aria-live="polite"
                  className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white"
                >
                  {selectedIndex + 1}
                  {" / "}
                  {images.length}
                </span>
              )}
          </div>

          {/* Mobile Pagination Dots */}

          {hasMultipleImages && (
            <div
              role="group"
              aria-label="Select product image"
              className="mt-2 flex flex-wrap items-center justify-center sm:hidden"
            >
              {images.map((image, index) => (
                <button
                  key={image.id}
                  type="button"
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={
                    selectedIndex === index
                  }
                  onClick={() =>
                    selectImage(index)
                  }
                  className="flex h-7 min-w-7 items-center justify-center rounded-full px-1"
                >
                  <span
                    className={cn(
                      "h-2 rounded-full",
                      "transition-all",
                      "motion-reduce:transition-none",

                      selectedIndex === index
                        ? "w-5 bg-burgundy"
                        : "w-2 bg-border"
                    )}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Thumbnails */}

      {hasThumbnails &&
        !isVertical && (
          <ProductGalleryThumbnails
            images={images}
            activeIndex={selectedIndex}
            position="bottom"
            onSelect={selectImage}
            className="mt-3"
          />
        )}

      {/* Fullscreen Lightbox */}

      {showFullscreen &&
        selectedImage && (
          <ProductGalleryLightbox
            images={images}
            activeIndex={selectedIndex}
            productName={productName}
            isOpen={isLightboxOpen}
            loop={loop}
            onSelect={selectImage}
            onClose={() =>
              setIsLightboxOpen(false)
            }
          />
        )}
    </section>
  );
}