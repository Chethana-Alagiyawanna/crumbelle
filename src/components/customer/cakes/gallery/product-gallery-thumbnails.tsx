"use client";

import { cn } from "@/lib/utils";

import {
  ProductGalleryImage,
} from "./product-gallery-image";

import type {
  ProductGalleryThumbnailsProps,
} from "./types";

export function ProductGalleryThumbnails({
  images,

  activeIndex,

  position = "bottom",

  onSelect,

  className,
}: ProductGalleryThumbnailsProps) {
  if (images.length <= 1) {
    return null;
  }

  return (
    <div
      role="group"
      aria-label="Product image thumbnails"
      className={cn(
        "flex min-w-0 gap-2 p-1",

        position === "left"
          ? "overflow-x-auto lg:max-h-112 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto"
          : "overflow-x-auto",

        className
      )}
    >
      {images.map((image, index) => {
        const isActive =
          activeIndex === index;

        return (
          <button
            key={image.id}
            type="button"
            aria-label={`View image ${index + 1}: ${image.alt ?? "Product photo"}`}
            aria-pressed={isActive}
            onClick={() =>
              onSelect(index)
            }
            className={cn(
              "relative shrink-0 overflow-hidden",
              "h-16 w-16 sm:h-20 sm:w-20",
              "rounded-brand-md border-2 p-0.5",
              "transition-all duration-200",
              "motion-reduce:transition-none",

              isActive
                ? "border-burgundy ring-2 ring-burgundy/15"
                : "border-border hover:border-gold"
            )}
          >
            <ProductGalleryImage
              src={
                image.thumbnailUrl ??
                image.url
              }
              alt={
                image.alt ??
                `Product image ${index + 1}`
              }
              className="rounded-brand-sm"
            />
          </button>
        );
      })}
    </div>
  );
}