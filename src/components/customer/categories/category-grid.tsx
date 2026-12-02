"use client";

import { CakeSlice } from "lucide-react";

import { cn } from "@/lib/utils";

import { Skeleton } from "@/components/ui/skeleton";

import { EmptyState } from "@/components/ui/empty-state";

import { CategoryCard } from "./category-card";

import type {
  CategoryGridProps,
  CategoryGridColumns,
} from "./types";

/* =========================================
   Responsive Grid Columns
========================================= */

const columnClasses: Record<
  CategoryGridColumns,
  string
> = {
  2: "sm:grid-cols-2",

  3: "sm:grid-cols-2 lg:grid-cols-3",

  4: "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",

  5: "sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5",

  6: "sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6",
};

/* =========================================
   Category Grid
========================================= */

export function CategoryGrid({
  categories,

  columns = 6,

  mobileColumns = 2,

  variant = "circle",

  cardProps,

  selectedId = null,

  isLoading = false,

  skeletonCount = 6,

  showEmptyState = true,

  emptyTitle = "No collections available",

  emptyDescription =
    "Our cake collections will appear here when they become available.",

  onSelect,

  className,

  gridClassName,
}: CategoryGridProps) {
  /* =========================================
     Grid Configuration
  ========================================= */

  const gridClasses = cn(
    "grid min-w-0 items-stretch",
    "gap-3 sm:gap-4 lg:gap-6",

    mobileColumns === 1
      ? "grid-cols-1"
      : "grid-cols-2",

    columnClasses[columns],

    gridClassName
  );

  const resolvedSkeletonCount =
    Number.isFinite(skeletonCount)
      ? Math.min(
          24,
          Math.max(
            1,
            Math.floor(skeletonCount)
          )
        )
      : 6;

  /* =========================================
     Loading State
  ========================================= */

  if (isLoading) {
    return (
      <section
        aria-label="Loading cake collections"
        aria-busy="true"
        className={className}
      >
        <span
          role="status"
          className="sr-only"
        >
          Loading cake collections.
        </span>

        <div
          aria-hidden="true"
          className={gridClasses}
        >
          {Array.from(
            {
              length: resolvedSkeletonCount,
            },
            (_, index) => (
              <div
                key={`category-skeleton-${index}`}
                className="space-y-3 rounded-brand-lg border border-border bg-white p-3"
              >
                <Skeleton
                  variant={
                    variant === "circle"
                      ? "circle"
                      : "rounded"
                  }
                  className={cn(
                    "mx-auto aspect-square w-full",

                    variant === "circle" &&
                      "max-w-44",

                    variant === "overlay" &&
                      "min-h-52"
                  )}
                />

                <Skeleton
                  variant="text"
                  className="mx-auto h-4 w-3/4"
                />

                <Skeleton
                  variant="text"
                  className="mx-auto h-3 w-1/2"
                />
              </div>
            )
          )}
        </div>
      </section>
    );
  }

  /* =========================================
     Empty State
  ========================================= */

  if (categories.length === 0) {
    if (!showEmptyState) {
      return null;
    }

    return (
      <div className={className}>
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          icon={CakeSlice}
          size="md"
        />
      </div>
    );
  }

  /* =========================================
     Category Cards
  ========================================= */

  return (
    <section
      aria-label="Cake collections"
      className={cn(
        "w-full min-w-0",

        className
      )}
    >
      <div className={gridClasses}>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}

            {...cardProps}

            category={category}

            variant={variant}

            isSelected={
              selectedId === category.id
            }

            onSelect={
              onSelect ??
              cardProps?.onSelect
            }
          />
        ))}
      </div>
    </section>
  );
}