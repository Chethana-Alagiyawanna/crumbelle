"use client";

import {
  SlidersHorizontal,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { FilterChip } from "./filter-chip";

import { cn } from "@/lib/utils";

import type {
  ActiveFilter,
  ActiveFiltersProps,
  FilterSize,
} from "./types";

/* =========================================
   Component Sizes
========================================= */

const sizeClasses: Record<FilterSize, string> = {
  sm: "gap-1.5",
  md: "gap-2",
  lg: "gap-3",
};

const titleClasses: Record<FilterSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

/* =========================================
   Reusable Active Filters
========================================= */

export function ActiveFilters({
  filters,
  onRemove,
  onClearAll,

  title = "Active Filters",
  clearAllLabel = "Clear All",

  showTitle = true,
  showCount = true,
  showClearAll = true,
  hideWhenEmpty = true,

  disabled = false,

  size = "md",

  className,
}: ActiveFiltersProps) {
  /* =========================================
     Normalize Active Filters
  ========================================= */

  const uniqueFilters = Array.from(
    new Map(
      filters.map((filter) => [
        filter.id,
        filter,
      ])
    ).values()
  );

  const filterCount =
    uniqueFilters.length;

  const removableFilters =
    uniqueFilters.filter(
      (filter) =>
        filter.removable !== false
    );

  const hasFilters =
    filterCount > 0;

  const hasRemovableFilters =
    removableFilters.length > 0;

  const canClearAll =
    showClearAll &&
    typeof onClearAll === "function" &&
    hasRemovableFilters;

  /* =========================================
     Handle Individual Removal
  ========================================= */

  function handleRemove(
    filter: ActiveFilter
  ) {
    if (
      disabled ||
      filter.removable === false
    ) {
      return;
    }

    onRemove(filter);
  }

  /* =========================================
     Handle Clear All
  ========================================= */

  function handleClearAll() {
    if (
      disabled ||
      !canClearAll
    ) {
      return;
    }

    onClearAll?.();
  }

  /* =========================================
     Hide Empty Filter Container
  ========================================= */

  if (
    hideWhenEmpty &&
    !hasFilters
  ) {
    return null;
  }

  /* =========================================
     Render Component
  ========================================= */

  return (
    <section
      aria-label={title}

      className={cn(
        "min-w-0 space-y-3",
        disabled && "opacity-60",
        className
      )}
    >
      {/* Active Filters Header */}

      {(showTitle ||
        showCount ||
        canClearAll) && (
        <div className="flex flex-wrap items-center justify-between gap-2">

          <div className="flex items-center gap-2">

            {showTitle && (
              <>
                <SlidersHorizontal
                  size={16}
                  className="shrink-0 text-burgundy"
                  aria-hidden="true"
                />

                <span
                  className={cn(
                    "font-medium text-text-primary",
                    titleClasses[size]
                  )}
                >
                  {title}
                </span>
              </>
            )}

            {/* Active Filter Count */}

            {showCount && (
              <span
                aria-label={`${filterCount} active filters`}

                className={cn(
                  "inline-flex min-w-6 items-center",
                  "justify-center rounded-full",
                  "bg-blush px-2 py-0.5",
                  "text-xs font-semibold text-burgundy"
                )}
              >
                {filterCount}
              </span>
            )}

          </div>

          {/* Clear All Button */}

          {canClearAll && (
            <Button
              type="button"

              variant="ghost"

              size="sm"

              disabled={disabled}

              onClick={handleClearAll}

              className="h-auto px-2 py-1 text-xs text-burgundy"
            >
              <X
                size={13}
                aria-hidden="true"
              />

              {clearAllLabel}
            </Button>
          )}

        </div>
      )}

      {/* Active Filter Chips */}

      {hasFilters ? (
        <ul
          className={cn(
            "flex flex-wrap items-center",
            sizeClasses[size]
          )}
        >
          {uniqueFilters.map((filter) => (
            <li
              key={filter.id}
              className="max-w-full"
            >
              <FilterChip
                label={filter.label}

                value={filter.displayValue}

                icon={filter.icon}

                removable={
                  filter.removable !== false
                }

                disabled={disabled}

                size={size}

                onRemove={() =>
                  handleRemove(filter)
                }
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-text-muted">
          No active filters.
        </p>
      )}

      {/* Accessible Filter Status */}

      <span
        role="status"

        aria-live="polite"

        aria-atomic="true"

        className="sr-only"
      >
        {filterCount === 0
          ? "No active filters"
          : `${filterCount} active ${
              filterCount === 1
                ? "filter"
                : "filters"
            }`}
      </span>

    </section>
  );
}