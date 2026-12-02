"use client";

import { useState } from "react";

import Link from "next/link";

import {
  CakeSlice,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  CategoryCardProps,
} from "./types";

/* =========================================
   Category Card
========================================= */

export function CategoryCard({
  category,

  variant = "default",

  showDescription = false,

  showCakeCount = true,

  showExploreLink = true,

  showFeaturedBadge = true,

  isSelected = false,

  disabled = false,

  onSelect,

  className,
}: CategoryCardProps) {
  /* =========================================
     Image State
  ========================================= */

  const [failedImageUrl, setFailedImageUrl] =
    useState<string | null>(null);

  const imageUnavailable =
    !category.imageUrl ||
    failedImageUrl === category.imageUrl;

  /* =========================================
     Configuration
  ========================================= */

  const isCircle =
    variant === "circle";

  const isOverlay =
    variant === "overlay";

  const isCompact =
    variant === "compact";

  const isDisabled =
    disabled ||
    category.isActive === false;

  const categoryHref =
    category.href ??
    `/shop?category=${encodeURIComponent(
      category.slug
    )}`;

  const hasCakeCount =
    typeof category.cakeCount === "number" &&
    Number.isFinite(category.cakeCount) &&
    category.cakeCount >= 0;

  const cakeCount =
    hasCakeCount
      ? Math.floor(category.cakeCount ?? 0)
      : 0;

  /* =========================================
     Shared Card Styles
  ========================================= */

  const cardClasses = cn(
    "group relative block h-full w-full min-w-0",
    "overflow-hidden rounded-brand-lg",
    "border border-border bg-white",
    "text-left shadow-brand-sm",
    "transition-all duration-300",
    "motion-reduce:transition-none",

    !isDisabled &&
      "hover:border-gold hover:shadow-brand-md",

    isSelected &&
      "border-burgundy ring-2 ring-burgundy/20",

    isDisabled &&
      "cursor-not-allowed opacity-60",

    isCircle &&
      "p-3 text-center sm:p-5",

    isCompact &&
      "p-2",

    isOverlay &&
      "min-h-52",

    className
  );

  /* =========================================
     Card Content
  ========================================= */

  const content = (
    <>
      {/* Category Image */}

      <div
        className={cn(
          "relative overflow-hidden bg-surface-muted",

          isCircle
            ? "mx-auto aspect-square w-full max-w-44 rounded-full"
            : isCompact
              ? "aspect-square rounded-brand-md"
              : isOverlay
                ? "absolute inset-0"
                : "aspect-[4/3]"
        )}
      >
        {imageUnavailable ? (
          <div className="flex h-full min-h-24 flex-col items-center justify-center gap-2 bg-blush/50 p-3 text-burgundy">
            <CakeSlice
              className={cn(
                isCompact
                  ? "h-8 w-8"
                  : "h-12 w-12"
              )}
              aria-hidden="true"
            />

            {!isCompact && (
              <span className="text-xs text-text-muted">
                Crumbelle
              </span>
            )}
          </div>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={category.imageUrl}
            alt={
              category.imageAlt ||
              category.name
            }
            loading="lazy"
            draggable={false}
            className={cn(
              "h-full w-full object-cover",
              "transition-transform duration-500",

              !isDisabled &&
                "group-hover:scale-105",

              "motion-reduce:transform-none",
              "motion-reduce:transition-none"
            )}
            onError={() =>
              setFailedImageUrl(
                category.imageUrl ?? null
              )
            }
          />
        )}

        {/* Featured Badge */}

        {showFeaturedBadge &&
          category.isFeatured &&
          !isCircle && (
            <span className="absolute left-2 top-2 z-10 rounded-brand-sm bg-gold px-2.5 py-1 text-[10px] font-semibold text-burgundy-dark">
              Featured
            </span>
          )}

        {/* Overlay Gradient */}

        {isOverlay && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent"
          />
        )}
      </div>

      {/* Selected Indicator */}

      {isSelected && (
        <span
          aria-hidden="true"
          className="absolute right-2 top-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-burgundy text-white shadow-brand-sm"
        >
          <CheckCircle2 className="h-4 w-4" />
        </span>
      )}

      {/* Category Information */}

      <div
        className={cn(
          "relative min-w-0 space-y-2",

          isCircle
            ? "pt-4 text-center"
            : isCompact
              ? "px-1 py-3 text-center"
              : isOverlay
                ? "flex min-h-52 flex-col justify-end p-4 text-white sm:p-6"
                : "p-4 sm:p-5"
        )}
      >
        {/* Category Name */}

        <h3
          className={cn(
            "line-clamp-2 font-serif font-semibold",

            isOverlay
              ? "text-xl text-white sm:text-2xl"
              : isCompact
                ? "text-sm text-burgundy"
                : "text-lg text-burgundy sm:text-xl"
          )}
        >
          {category.name}
        </h3>

        {/* Description */}

        {showDescription &&
          category.description && (
            <p
              className={cn(
                "line-clamp-2 text-xs leading-relaxed",

                isOverlay
                  ? "text-white/85"
                  : "text-text-secondary"
              )}
            >
              {category.description}
            </p>
          )}

        {/* Cake Count */}

        {showCakeCount &&
          hasCakeCount && (
            <p
              className={cn(
                "text-xs",

                isOverlay
                  ? "text-white/80"
                  : "text-text-muted"
              )}
            >
              {cakeCount}{" "}

              {cakeCount === 1
                ? "cake"
                : "cakes"}
            </p>
          )}

        {/* Circle Featured Badge */}

        {isCircle &&
          showFeaturedBadge &&
          category.isFeatured && (
            <span className="inline-flex rounded-full bg-gold-light px-2.5 py-1 text-[10px] font-medium text-burgundy">
              Featured
            </span>
          )}

        {/* Explore Label */}

        {showExploreLink &&
          !isDisabled && (
            <span
              className={cn(
                "inline-flex items-center gap-1.5",
                "text-xs font-medium",

                isOverlay
                  ? "text-gold"
                  : "text-burgundy"
              )}
            >
              Explore Collection

              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </span>
          )}

        {/* Unavailable State */}

        {isDisabled && (
          <span
            className={cn(
              "block text-xs",

              isOverlay
                ? "text-white/80"
                : "text-text-muted"
            )}
          >
            Currently unavailable
          </span>
        )}
      </div>
    </>
  );

  /* =========================================
     Disabled Card
  ========================================= */

  if (isDisabled) {
    return (
      <article
        className={cardClasses}
      >
        {content}
      </article>
    );
  }

  /* =========================================
     Selectable Card
  ========================================= */

  if (onSelect) {
    return (
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={() => onSelect(category)}
        className={cardClasses}
      >
        {content}
      </button>
    );
  }

  /* =========================================
     Navigation Card
  ========================================= */

  return (
    <Link
      href={categoryHref}
      aria-label={`Explore ${category.name}`}
      className={cardClasses}
    >
      {content}
    </Link>
  );
}