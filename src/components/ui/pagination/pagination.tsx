"use client";

import { cn } from "@/lib/utils";

import { PaginationNavigation } from "./pagination-navigation";

import { PaginationPageSize } from "./pagination-page-size";

import { PaginationInfo } from "./pagination-info";

import { getPaginationMeta } from "./pagination-utils";

import type {
  PaginationProps,
  PaginationAlignment,
  PaginationSize,
} from "./types";

/* =========================================
   Pagination Alignment Configuration
========================================= */

const alignmentClasses: Record<
  PaginationAlignment,
  string
> = {
  left: "justify-start",

  center: "justify-center",

  right: "justify-end",

  between: "justify-between",
};

/* =========================================
   Pagination Size Configuration
========================================= */

const sizeClasses: Record<
  PaginationSize,
  string
> = {
  sm: "gap-2 px-3 py-2.5",

  md: "gap-3 px-4 py-3.5",

  lg: "gap-4 px-5 py-5",
};

/* =========================================
   Main Pagination Component
========================================= */

export function Pagination({
  currentPage,
  pageSize,
  totalItems,

  onPageChange,
  onPageSizeChange,

  pageSizeOptions,

  siblingCount = 1,
  boundaryCount = 1,

  showFirstLast = true,
  showPreviousNext = true,
  showPageNumbers = true,
  showNavigationLabels = false,

  showPageSize = true,
  showInfo = true,
  showTotal = true,
  showRange = true,

  hideOnSinglePage = false,
  responsive = true,

  disabled = false,
  isLoading = false,

  itemLabel = "records",
  singularItemLabel = "record",

  pageSizeLabel = "Rows per page",
  emptyMessage,

  size = "md",
  variant = "default",
  align = "between",

  bordered = false,

  leadingContent,
  trailingContent,

  className,
  navigationClassName,
  infoClassName,
  pageSizeClassName,
}: PaginationProps) {
  /* =========================================
     Calculate Pagination Metadata
  ========================================= */

  const meta = getPaginationMeta(
    currentPage,
    pageSize,
    totalItems
  );

  /* =========================================
     Resolve Visibility
  ========================================= */

  const shouldShowInfo =
    showInfo &&
    (showRange || showTotal);

  const shouldShowPageSize =
    showPageSize &&
    typeof onPageSizeChange === "function";

  const shouldShowNavigation =
    showFirstLast ||
    showPreviousNext ||
    showPageNumbers;

  /* =========================================
     Hide Single Page Pagination
  ========================================= */

  if (
    hideOnSinglePage &&
    meta.totalPages <= 1 &&
    !isLoading
  ) {
    return null;
  }

  /* =========================================
     Handle Page Change
  ========================================= */

  function handlePageChange(
    nextPage: number
  ) {
    if (
      disabled ||
      isLoading ||
      meta.isEmpty
    ) {
      return;
    }

    onPageChange(nextPage);
  }

  /* =========================================
     Handle Page Size Change
  ========================================= */

  function handlePageSizeChange(
    nextPageSize: number
  ) {
    if (
      disabled ||
      isLoading ||
      !onPageSizeChange
    ) {
      return;
    }

    onPageSizeChange(nextPageSize);
  }

  /* =========================================
     Pagination Information
  ========================================= */

  const information = shouldShowInfo ? (
    <PaginationInfo
      currentPage={meta.currentPage}
      pageSize={meta.pageSize}
      totalItems={meta.totalItems}
      itemLabel={itemLabel}
      singularItemLabel={singularItemLabel}
      showTotal={showTotal}
      showRange={showRange}
      emptyMessage={emptyMessage}
      isLoading={isLoading}
      className={infoClassName}
    />
  ) : null;

  /* =========================================
     Page Size Selector
  ========================================= */

  const pageSizeSelector =
    shouldShowPageSize ? (
      <PaginationPageSize
        pageSize={meta.pageSize}
        options={pageSizeOptions}
        onPageSizeChange={
          handlePageSizeChange
        }
        label={pageSizeLabel}
        disabled={disabled}
        isLoading={isLoading}
        size={size}
        className={pageSizeClassName}
      />
    ) : null;

  /* =========================================
     Desktop Navigation
  ========================================= */

  const desktopNavigation =
    shouldShowNavigation ? (
      <PaginationNavigation
        currentPage={meta.currentPage}
        totalPages={meta.totalPages}
        onPageChange={handlePageChange}
        siblingCount={siblingCount}
        boundaryCount={boundaryCount}
        showFirstLast={showFirstLast}
        showPreviousNext={
          showPreviousNext
        }
        showPageNumbers={
          showPageNumbers
        }
        showNavigationLabels={
          showNavigationLabels
        }
        disabled={disabled}
        isLoading={isLoading}
        size={size}
        variant={variant}
        className={navigationClassName}
      />
    ) : null;

  /* =========================================
     Mobile Navigation
  ========================================= */

  const mobileNavigation =
    shouldShowNavigation ? (
      <PaginationNavigation
        currentPage={meta.currentPage}
        totalPages={meta.totalPages}
        onPageChange={handlePageChange}
        showFirstLast={false}
        showPreviousNext={
          showPreviousNext ||
          showFirstLast
        }
        showPageNumbers={false}
        showNavigationLabels={true}
        compact={true}
        disabled={disabled}
        isLoading={isLoading}
        size={size}
        variant={variant}
        className={navigationClassName}
      />
    ) : null;

  /* =========================================
     Pagination Component Render
  ========================================= */

  return (
    <div
      aria-busy={isLoading}
      className={cn(
        "w-full min-w-0",
        "bg-white",

        bordered &&
          "rounded-brand-lg border border-border",

        sizeClasses[size],

        className
      )}
    >
      {/* =================================
          Leading Content
      ================================= */}

      {leadingContent && (
        <div className="mb-3">
          {leadingContent}
        </div>
      )}

      {/* =================================
          Responsive Pagination Layout
      ================================= */}

      {responsive ? (
        <div
          className={cn(
            "flex flex-col gap-3",
            "xl:flex-row xl:items-center",
            align === "left" &&
              "xl:justify-start",
            align === "center" &&
              "xl:justify-center",
            align === "right" &&
              "xl:justify-end",
            align === "between" &&
              "xl:justify-between"
          )}
        >
          {/* Record Information */}

          {shouldShowInfo && (
            <div
              className={cn(
                "min-w-0 text-center",
                "xl:text-left"
              )}
            >
              {information}
            </div>
          )}

          {/* Desktop and Tablet Navigation */}

          {shouldShowNavigation && (
            <div
              className={cn(
                "hidden min-w-0",
                "sm:flex sm:justify-center"
              )}
            >
              {desktopNavigation}
            </div>
          )}

          {/* Compact Mobile Navigation */}

          {shouldShowNavigation && (
            <div className="flex justify-center sm:hidden">
              {mobileNavigation}
            </div>
          )}

          {/* Page Size Selector */}

          {shouldShowPageSize && (
            <div
              className={cn(
                "flex justify-center",
                "xl:justify-end"
              )}
            >
              {pageSizeSelector}
            </div>
          )}
        </div>
      ) : (
        /* ===============================
           Non-Responsive Layout
        =============================== */

        <div
          className={cn(
            "flex flex-wrap items-center gap-3",

            alignmentClasses[align]
          )}
        >
          {information}

          {desktopNavigation}

          {pageSizeSelector}
        </div>
      )}

      {/* =================================
          Trailing Content
      ================================= */}

      {trailingContent && (
        <div className="mt-3">
          {trailingContent}
        </div>
      )}
    </div>
  );
}