"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  ProductGalleryImage,
} from "./product-gallery-image";

import type {
  ProductGalleryLightboxProps,
} from "./types";

export function ProductGalleryLightbox({
  images,

  activeIndex,

  isOpen,

  onClose,

  onSelect,

  productName = "Cake",

  loop = true,
}: ProductGalleryLightboxProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const closeButtonRef =
    useRef<HTMLButtonElement>(null);

  const [zoomedImageId, setZoomedImageId] =
    useState<string | null>(null);

  const image =
    images[activeIndex];

  const isZoomed =
    Boolean(image) &&
    zoomedImageId === image?.id;

  const canGoPrevious =
    images.length > 1 &&
    (
      loop ||
      activeIndex > 0
    );

  const canGoNext =
    images.length > 1 &&
    (
      loop ||
      activeIndex < images.length - 1
    );

  /* Dialog Lifecycle */

  useEffect(() => {
    const dialog =
      dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();

      closeButtonRef.current?.focus();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  /* Body Scroll Lock */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  /* Navigation */

  function selectImage(index: number) {
    setZoomedImageId(null);

    onSelect(index);
  }

  function goPrevious() {
    if (!canGoPrevious) {
      return;
    }

    selectImage(
      activeIndex === 0
        ? images.length - 1
        : activeIndex - 1
    );
  }

  function goNext() {
    if (!canGoNext) {
      return;
    }

    selectImage(
      activeIndex === images.length - 1
        ? 0
        : activeIndex + 1
    );
  }

  function handleClose() {
    setZoomedImageId(null);

    onClose();
  }

  const controlClasses = cn(
    "inline-flex h-11 w-11 shrink-0",
    "items-center justify-center",
    "rounded-full bg-white/10 text-white",
    "transition-colors hover:bg-white/20",
    "disabled:cursor-not-allowed",
    "disabled:opacity-30"
  );

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${productName} fullscreen gallery`}
      onCancel={(event) => {
        event.preventDefault();

        handleClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();

          goPrevious();
        }

        if (event.key === "ArrowRight") {
          event.preventDefault();

          goNext();
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-black/95 p-0 text-white backdrop:bg-black/90"
    >
      <div className="flex h-full min-h-0 flex-col">

        {/* Lightbox Header */}

        <header className="flex shrink-0 items-center justify-between gap-3 p-4 sm:p-6">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold sm:text-base">
              {productName}
            </p>

            <p
              aria-live="polite"
              className="text-xs text-white/60"
            >
              {images.length > 0
                ? activeIndex + 1
                : 0}
              {" / "}
              {images.length}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!image}
              aria-label={
                isZoomed
                  ? "Zoom out"
                  : "Zoom in"
              }
              onClick={() =>
                setZoomedImageId(
                  isZoomed
                    ? null
                    : image?.id ?? null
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

            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close image gallery"
              onClick={handleClose}
              className={controlClasses}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </header>

        {/* Fullscreen Image */}

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <div
            className={cn(
              "h-full w-full",

              isZoomed
                ? "overflow-auto"
                : "overflow-hidden"
            )}
          >
            <div
              className={cn(
                "h-full w-full",

                isZoomed &&
                  "min-h-[200%] min-w-[200%]"
              )}
            >
              <ProductGalleryImage
                src={image?.url}
                alt={
                  image?.alt ??
                  productName
                }
                fit="contain"
                priority
                className="bg-transparent"
              />
            </div>
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                disabled={!canGoPrevious}
                onClick={goPrevious}
                className={cn(
                  controlClasses,

                  "absolute left-3 top-1/2 -translate-y-1/2 sm:left-6"
                )}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                aria-label="Next image"
                disabled={!canGoNext}
                onClick={goNext}
                className={cn(
                  controlClasses,

                  "absolute right-3 top-1/2 -translate-y-1/2 sm:right-6"
                )}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>

        {/* Lightbox Thumbnails */}

        {images.length > 1 && (
          <div className="shrink-0 overflow-x-auto p-4">
            <div className="mx-auto flex w-max gap-2">
              {images.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={
                    activeIndex === index
                  }
                  onClick={() =>
                    selectImage(index)
                  }
                  className={cn(
                    "h-14 w-14 shrink-0 overflow-hidden",
                    "rounded-lg border-2 p-0.5",
                    "sm:h-16 sm:w-16",

                    activeIndex === index
                      ? "border-gold"
                      : "border-white/20 hover:border-white"
                  )}
                >
                  <ProductGalleryImage
                    src={
                      item.thumbnailUrl ??
                      item.url
                    }
                    alt={
                      item.alt ??
                      `Image ${index + 1}`
                    }
                    className="rounded-md"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}