"use client";

import { useState } from "react";

import { CakeSlice } from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  ProductGalleryImageProps,
} from "./types";

export function ProductGalleryImage({
  src,

  alt,

  fit = "cover",

  priority = false,

  className,

  imageClassName,
}: ProductGalleryImageProps) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const imageUnavailable =
    !src || failedImage === src;

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden",
        "bg-surface-muted",
        className
      )}
    >
      {imageUnavailable ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full min-h-12 w-full flex-col items-center justify-center gap-2 bg-blush/40 p-2 text-burgundy"
        >
          <CakeSlice
            className="h-1/4 max-h-16 min-h-5 w-auto"
            aria-hidden="true"
          />

          <span className="text-xs font-medium">
            Crumbelle
          </span>
        </div>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt={alt}
          loading={
            priority
              ? "eager"
              : "lazy"
          }
          fetchPriority={
            priority
              ? "high"
              : "auto"
          }
          draggable={false}
          onError={() =>
            setFailedImage(src ?? null)
          }
          className={cn(
            "block h-full w-full select-none",

            fit === "contain"
              ? "object-contain"
              : "object-cover",

            imageClassName
          )}
        />
      )}
    </div>
  );
}