"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

import { Select } from "@/components/ui/select";

import {
  DEFAULT_PAGE_SIZE_OPTIONS,
  normalizePageSize,
  normalizePageSizeOptions,
} from "./pagination-utils";

import type {
  PaginationPageSizeProps,
  PaginationSize,
} from "./types";

/* =========================================
   Page Size Styling
========================================= */

const selectSizeClasses: Record<
  PaginationSize,
  string
> = {
  sm: "h-8 min-h-8 text-xs",
  md: "h-10 min-h-10 text-sm",
  lg: "h-12 min-h-12 text-base",
};

const labelSizeClasses: Record<
  PaginationSize,
  string
> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

/* =========================================
   Pagination Page Size Component
========================================= */

export function PaginationPageSize({
  pageSize,

  options = DEFAULT_PAGE_SIZE_OPTIONS,

  onPageSizeChange,

  label = "Rows per page",
  showLabel = true,

  disabled = false,
  isLoading = false,

  size = "md",

  className,
}: PaginationPageSizeProps) {
  /* =========================================
     Accessible Select ID
  ========================================= */

  const selectId = useId();

  /* =========================================
     Normalize Current Page Size
  ========================================= */

  const safePageSize =
    normalizePageSize(pageSize);

  /* =========================================
     Normalize Available Options
  ========================================= */

  const normalizedOptions =
    normalizePageSizeOptions(options);

  /* =========================================
     Ensure Current Value Exists
  ========================================= */

  const hasCurrentOption =
    normalizedOptions.some(
      (option) =>
        option.value === safePageSize
    );

  const availableOptions =
    hasCurrentOption
      ? normalizedOptions
      : [
          ...normalizedOptions,
          {
            label: String(safePageSize),
            value: safePageSize,
            disabled: false,
          },
        ].sort(
          (first, second) =>
            first.value - second.value
        );

  /* =========================================
     Convert to Select Options
  ========================================= */

  const selectOptions =
    availableOptions.map((option) => ({
      label: option.label,

      value: String(option.value),

      disabled: option.disabled,
    }));

  /* =========================================
     Disabled State
  ========================================= */

  const isDisabled =
    disabled || isLoading;

  /* =========================================
     Handle Page Size Change
  ========================================= */

  function handlePageSizeChange(
    value: string
  ) {
    if (isDisabled) {
      return;
    }

    const nextPageSize = Number(value);

    if (
      !Number.isSafeInteger(nextPageSize) ||
      nextPageSize < 1
    ) {
      return;
    }

    const selectedOption =
      availableOptions.find(
        (option) =>
          option.value === nextPageSize
      );

    if (
      !selectedOption ||
      selectedOption.disabled
    ) {
      return;
    }

    if (
      nextPageSize === safePageSize
    ) {
      return;
    }

    onPageSizeChange(nextPageSize);
  }

  /* =========================================
     Component Render
  ========================================= */

  return (
    <div
      aria-busy={isLoading}
      className={cn(
        "flex shrink-0 items-center gap-2.5",
        className
      )}
    >
      {/* Page Size Label */}

      {showLabel && (
        <label
          htmlFor={selectId}
          className={cn(
            "whitespace-nowrap",
            "font-medium text-text-secondary",

            labelSizeClasses[size],

            isDisabled && "opacity-60"
          )}
        >
          {label}
        </label>
      )}

      {/* Page Size Selector */}

      <div className="min-w-20">
        <Select
          id={selectId}
          aria-label={
            showLabel ? undefined : label
          }
          value={String(safePageSize)}
          options={selectOptions}
          disabled={isDisabled}
          fullWidth={true}
          onChange={(event) =>
            handlePageSizeChange(
              event.target.value
            )
          }
          className={cn(
            "rounded-brand-md",
            "bg-white font-medium",
            "text-text-primary",

            selectSizeClasses[size]
          )}
        />
      </div>
    </div>
  );
}