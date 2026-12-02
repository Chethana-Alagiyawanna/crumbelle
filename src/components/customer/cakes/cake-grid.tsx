"use client";

import {
  CakeSlice,
  SearchX,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import { EmptyState } from "@/components/ui/empty-state";

import { ErrorState } from "@/components/ui/error-state";

import { CakeCard } from "./cake-card";

import {
  CakeCardSkeleton,
} from "./cake-card-skeleton";

import type {
  CakeGridProps,
  CakeGridColumns,
  CakeGridGap,
} from "./types";

/* =========================================
   Responsive Grid Columns
========================================= */

const columnClasses: Record<
  CakeGridColumns,
  string
> = {
  2: "sm:grid-cols-2",

  3: "sm:grid-cols-2 lg:grid-cols-3",

  4: "sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4",

  5: "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5",

  6: "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6",
};

/* =========================================
   Grid Spacing
========================================= */

const gapClasses: Record<
  CakeGridGap,
  string
> = {
  sm: "gap-3 sm:gap-4",

  md: "gap-4 sm:gap-5 lg:gap-6",

  lg: "gap-5 sm:gap-6 lg:gap-8",
};

/* =========================================
   Cake Product Grid
========================================= */

export function CakeGrid({
  cakes,

  columns = 4,

  mobileColumns = 2,

  layout = "grid",

  gap = "md",

  cardVariant = "default",

  cardProps,

  isLoading = false,

  skeletonCount = 8,

  error = null,

  isRetrying = false,

  wishlistedIds = [],

  addingToCartIds = [],

  wishlistLoadingIds = [],

  showResultCount = false,

  showEmptyState = true,

  emptyTitle = "No cakes found",

  emptyDescription =
    "We couldn't find any cakes matching your selection. Try exploring another collection.",

  emptyActionLabel = "Browse All Cakes",

  onEmptyAction,

  onRetry,

  onAddToCart,

  onToggleWishlist,

  onQuickView,

  className,

  gridClassName,
}: CakeGridProps) {
  /* =========================================
     Layout Configuration
  ========================================= */

  const isListLayout =
    layout === "list";

  const resolvedCardVariant =
    isListLayout
      ? "horizontal"
      : cardVariant;

  const resolvedSkeletonCount =
    Number.isFinite(skeletonCount)
      ? Math.min(
          24,
          Math.max(
            1,
            Math.floor(skeletonCount)
          )
        )
      : 8;

  const gridClasses = cn(
    "grid min-w-0 items-stretch",

    isListLayout
      ? "grid-cols-1"
      : [
          mobileColumns === 1
            ? "grid-cols-1"
            : "grid-cols-2",

          columnClasses[columns],
        ],

    gapClasses[gap],

    gridClassName
  );

  /* =========================================
     Product State Lookups
  ========================================= */

  const wishlistSet =
    new Set(wishlistedIds);

  const addingToCartSet =
    new Set(addingToCartIds);

  const wishlistLoadingSet =
    new Set(wishlistLoadingIds);

  /* =========================================
     Loading State
  ========================================= */

  if (isLoading) {
    return (
      <section
        aria-label="Loading cake products"
        aria-busy="true"
        className={cn(
          "w-full space-y-4",

          className
        )}
      >
        <span
          role="status"
          className="sr-only"
        >
          Loading cakes. Please wait.
        </span>

        {showResultCount && (
          <div
            aria-hidden="true"
            className="h-4 w-32 animate-pulse rounded-brand-sm bg-border-light motion-reduce:animate-none"
          />
        )}

        <div
          aria-hidden="true"
          className={gridClasses}
        >
          {Array.from(
            {
              length: resolvedSkeletonCount,
            },
            (_, index) => (
              <CakeCardSkeleton
                key={`cake-skeleton-${index}`}
              />
            )
          )}
        </div>
      </section>
    );
  }

  /* =========================================
     Error State
  ========================================= */

  if (error) {
    return (
      <div
        className={cn(
          "w-full",

          className
        )}
      >
        <ErrorState
          title="Unable to load cakes"
          description={error}
          variant="error"
          onRetry={onRetry}
          isRetrying={isRetrying}
          retryText="Try Again"
        />
      </div>
    );
  }

  /* =========================================
     Empty State
  ========================================= */

  if (cakes.length === 0) {
    if (!showEmptyState) {
      return null;
    }

    return (
      <div
        className={cn(
          "w-full",

          className
        )}
      >
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          icon={SearchX}
          size="lg"
          action={
            onEmptyAction ? (
              <Button
                type="button"
                variant="primary"
                onClick={onEmptyAction}
              >
                <CakeSlice
                  className="h-4 w-4"
                  aria-hidden="true"
                />

                {emptyActionLabel}
              </Button>
            ) : undefined
          }
        />
      </div>
    );
  }

  /* =========================================
     Product Grid
  ========================================= */

  return (
    <section
      aria-label="Cake products"
      className={cn(
        "w-full min-w-0 space-y-4",

        className
      )}
    >
      {/* Product Result Count */}

      {showResultCount && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            role="status"
            aria-live="polite"
            className="text-sm text-text-secondary"
          >
            Showing{" "}

            <span className="font-semibold text-burgundy">
              {cakes.length}
            </span>{" "}

            {cakes.length === 1
              ? "cake"
              : "cakes"}
          </p>
        </div>
      )}

      {/* Responsive Product Cards */}

      <div className={gridClasses}>
        {cakes.map((cake) => (
          <CakeCard
            key={cake.id}

            {...cardProps}

            cake={cake}

            variant={resolvedCardVariant}

            isWishlisted={
              wishlistSet.has(cake.id)
            }

            isAddingToCart={
              addingToCartSet.has(cake.id)
            }

            isWishlistLoading={
              wishlistLoadingSet.has(cake.id)
            }

            onAddToCart={
              onAddToCart ??
              cardProps?.onAddToCart
            }

            onToggleWishlist={
              onToggleWishlist ??
              cardProps?.onToggleWishlist
            }

            onQuickView={
              onQuickView ??
              cardProps?.onQuickView
            }
          />
        ))}
      </div>
    </section>
  );
}