import { cn } from "@/lib/utils";

import { Skeleton } from "@/components/ui/skeleton";

import {
  getPaginationMeta,
} from "./pagination-utils";

import type {
  PaginationInfoProps,
} from "./types";

/* =========================================
   Number Formatter
========================================= */

const numberFormatter =
  new Intl.NumberFormat("en-LK");

/* =========================================
   Pagination Information Component
========================================= */

export function PaginationInfo({
  currentPage,
  pageSize,
  totalItems,

  itemLabel = "records",
  singularItemLabel = "record",

  showTotal = true,
  showRange = true,

  emptyMessage,

  isLoading = false,

  className,
}: PaginationInfoProps) {
  /* =========================================
     Calculate Pagination Metadata
  ========================================= */

  const meta = getPaginationMeta(
    currentPage,
    pageSize,
    totalItems
  );

  /* =========================================
     Resolve Record Label
  ========================================= */

  const resolvedItemLabel =
    meta.totalItems === 1
      ? singularItemLabel
      : itemLabel;

  /* =========================================
     Format Record Numbers
  ========================================= */

  const formattedStart =
    numberFormatter.format(
      meta.startItem
    );

  const formattedEnd =
    numberFormatter.format(
      meta.endItem
    );

  const formattedTotal =
    numberFormatter.format(
      meta.totalItems
    );

  const visibleCount =
    meta.isEmpty
      ? 0
      : meta.endItem -
        meta.startItem +
        1;

  /* =========================================
     Format Current Record Range
  ========================================= */

  const formattedRange =
    meta.startItem === meta.endItem
      ? formattedStart
      : `${formattedStart}–${formattedEnd}`;

  /* =========================================
     Hidden Information State
  ========================================= */

  if (!showRange && !showTotal) {
    return null;
  }

  /* =========================================
     Loading State
  ========================================= */

  if (isLoading) {
    return (
      <div
        role="status"
        aria-label="Loading pagination information"
        className={cn(
          "flex items-center",
          className
        )}
      >
        <Skeleton
          variant="text"
          width={180}
          height={16}
          className="max-w-full"
        />
      </div>
    );
  }

  /* =========================================
     Empty Dataset State
  ========================================= */

  if (meta.isEmpty) {
    return (
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          "text-sm text-text-muted",
          className
        )}
      >
        {emptyMessage ??
          `Showing 0 ${itemLabel}`}
      </p>
    );
  }

  /* =========================================
     Pagination Information Render
  ========================================= */

  return (
    <p
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={cn(
        "text-sm leading-relaxed",
        "text-text-secondary",
        className
      )}
    >
      {/* Range and Total */}

      {showRange && showTotal && (
        <>
          Showing{" "}

          <span className="font-semibold text-text-primary">
            {formattedRange}
          </span>

          {" "}of{" "}

          <span className="font-semibold text-text-primary">
            {formattedTotal}
          </span>

          {" "}{resolvedItemLabel}
        </>
      )}

      {/* Range Only */}

      {showRange && !showTotal && (
        <>
          Showing{" "}

          <span className="font-semibold text-text-primary">
            {formattedRange}
          </span>

          {" "}

          {visibleCount === 1
            ? singularItemLabel
            : itemLabel}
        </>
      )}

      {/* Total Only */}

      {!showRange && showTotal && (
        <>
          <span className="font-semibold text-text-primary">
            {formattedTotal}
          </span>

          {" "}{resolvedItemLabel} total
        </>
      )}
    </p>
  );
}