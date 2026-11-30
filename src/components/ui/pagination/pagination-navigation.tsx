"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  clampPage,
  getPaginationRange,
  normalizeTotalItems,
} from "./pagination-utils";

import type {
  PaginationNavigationProps,
  PaginationSize,
  PaginationVariant,
} from "./types";

/* =========================================
   Navigation Size Configuration
========================================= */

const sizeClasses: Record<
  PaginationSize,
  string
> = {
  sm: "h-8 min-w-8 px-2 text-xs",
  md: "h-10 min-w-10 px-3 text-sm",
  lg: "h-12 min-w-12 px-4 text-base",
};

const iconSizes: Record<
  PaginationSize,
  number
> = {
  sm: 14,
  md: 16,
  lg: 18,
};

/* =========================================
   Navigation Variant Configuration
========================================= */

const variantClasses: Record<
  PaginationVariant,
  string
> = {
  default:
    "border border-transparent bg-white hover:bg-blush hover:text-burgundy",

  outline:
    "border border-border bg-white hover:border-burgundy hover:text-burgundy",

  minimal:
    "border border-transparent bg-transparent hover:bg-surface-muted hover:text-burgundy",
};

/* =========================================
   Pagination Navigation Component
========================================= */

export function PaginationNavigation({
  currentPage,
  totalPages,

  onPageChange,

  siblingCount = 1,
  boundaryCount = 1,

  showFirstLast = true,
  showPreviousNext = true,
  showPageNumbers = true,
  showNavigationLabels = false,

  compact = false,

  disabled = false,
  isLoading = false,

  size = "md",
  variant = "default",

  className,
}: PaginationNavigationProps) {
  /* =========================================
     Normalize Pagination Values
  ========================================= */

  const safeTotalPages =
    normalizeTotalItems(totalPages);

  const safeCurrentPage = clampPage(
    currentPage,
    safeTotalPages
  );

  const isEmpty =
    safeTotalPages === 0;

  const isFirstPage =
    safeCurrentPage === 1;

  const isLastPage =
    isEmpty ||
    safeCurrentPage === safeTotalPages;

  const isDisabled =
    disabled || isLoading || isEmpty;

  const iconSize = iconSizes[size];

  /* =========================================
     Generate Page Numbers
  ========================================= */

  const paginationItems =
    getPaginationRange({
      currentPage: safeCurrentPage,
      totalPages: safeTotalPages,
      siblingCount,
      boundaryCount,
    });

  /* =========================================
     Handle Page Navigation
  ========================================= */

  function handlePageChange(
    page: number
  ) {
    if (isDisabled) {
      return;
    }

    const nextPage = clampPage(
      page,
      safeTotalPages
    );

    if (
      nextPage === safeCurrentPage
    ) {
      return;
    }

    onPageChange(nextPage);
  }

  /* =========================================
     Shared Button Styles
  ========================================= */

  function getButtonClasses(
    active = false
  ) {
    return cn(
      "inline-flex shrink-0 items-center justify-center gap-1.5",
      "rounded-brand-md font-medium",
      "whitespace-nowrap select-none",
      "transition-colors duration-150",
      "focus-visible:outline-2",
      "focus-visible:outline-offset-2",
      "focus-visible:outline-burgundy",
      "disabled:cursor-not-allowed",
      "disabled:opacity-40",

      sizeClasses[size],

      active
        ? "border border-burgundy bg-burgundy text-white"
        : cn(
            "text-text-secondary",
            variantClasses[variant]
          )
    );
  }

  /* =========================================
     Navigation Render
  ========================================= */

  return (
    <nav
      aria-label="Pagination"
      aria-busy={isLoading}
      className={cn(
        "flex flex-wrap items-center justify-center gap-1.5",
        className
      )}
    >
      {/* =================================
          First Page Button
      ================================= */}

      {showFirstLast && !compact && (
        <button
          type="button"
          aria-label="Go to first page"
          title="First page"
          disabled={
            isDisabled || isFirstPage
          }
          onClick={() =>
            handlePageChange(1)
          }
          className={getButtonClasses()}
        >
          <ChevronsLeft
            size={iconSize}
            aria-hidden="true"
          />
        </button>
      )}

      {/* =================================
          Previous Page Button
      ================================= */}

      {showPreviousNext && (
        <button
          type="button"
          aria-label="Go to previous page"
          title="Previous page"
          disabled={
            isDisabled || isFirstPage
          }
          onClick={() =>
            handlePageChange(
              safeCurrentPage - 1
            )
          }
          className={getButtonClasses()}
        >
          <ChevronLeft
            size={iconSize}
            aria-hidden="true"
          />

          {showNavigationLabels && (
            <span>Previous</span>
          )}
        </button>
      )}

      {/* =================================
          Compact Navigation Information
      ================================= */}

      {compact ? (
        <span
          aria-live="polite"
          aria-atomic="true"
          className={cn(
            "whitespace-nowrap",
            "px-2 font-medium",
            "text-burgundy",
            size === "sm"
              ? "text-xs"
              : size === "lg"
                ? "text-base"
                : "text-sm"
          )}
        >
          {isEmpty
            ? 0
            : safeCurrentPage}{" "}
          of {safeTotalPages}
        </span>
      ) : (
        /* ===============================
           Numbered Page Navigation
        =============================== */

        showPageNumbers &&
        paginationItems.map((item) => {
          /* Ellipsis */

          if (
            typeof item !== "number"
          ) {
            return (
              <span
                key={item}
                aria-hidden="true"
                className={cn(
                  "inline-flex items-center justify-center",
                  "text-text-muted",
                  sizeClasses[size]
                )}
              >
                <MoreHorizontal
                  size={iconSize}
                />
              </span>
            );
          }

          /* Page Number */

          const isActive =
            item === safeCurrentPage;

          return (
            <button
              key={item}
              type="button"
              aria-label={`Go to page ${item}`}
              aria-current={
                isActive
                  ? "page"
                  : undefined
              }
              title={`Page ${item}`}
              disabled={isDisabled}
              onClick={() =>
                handlePageChange(item)
              }
              className={
                getButtonClasses(isActive)
              }
            >
              {item}
            </button>
          );
        })
      )}

      {/* =================================
          Next Page Button
      ================================= */}

      {showPreviousNext && (
        <button
          type="button"
          aria-label="Go to next page"
          title="Next page"
          disabled={
            isDisabled || isLastPage
          }
          onClick={() =>
            handlePageChange(
              safeCurrentPage + 1
            )
          }
          className={getButtonClasses()}
        >
          {showNavigationLabels && (
            <span>Next</span>
          )}

          <ChevronRight
            size={iconSize}
            aria-hidden="true"
          />
        </button>
      )}

      {/* =================================
          Last Page Button
      ================================= */}

      {showFirstLast && !compact && (
        <button
          type="button"
          aria-label="Go to last page"
          title="Last page"
          disabled={
            isDisabled || isLastPage
          }
          onClick={() =>
            handlePageChange(
              safeTotalPages
            )
          }
          className={getButtonClasses()}
        >
          <ChevronsRight
            size={iconSize}
            aria-hidden="true"
          />
        </button>
      )}
    </nav>
  );
}