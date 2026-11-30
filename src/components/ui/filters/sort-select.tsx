"use client";

import { useId } from "react";

import {
  ArrowDownUp,
  LoaderCircle,
} from "lucide-react";

import { Select } from "@/components/ui/select";

import { cn } from "@/lib/utils";

import type {
  SortSelectProps,
  FilterSize,
} from "./types";

/* =========================================
   Sort Selector Sizes
========================================= */

const sizeClasses: Record<FilterSize, string> = {
  sm: "h-9 text-xs",
  md: "h-11 text-sm",
  lg: "h-12 text-base",
};

const iconSizes: Record<FilterSize, number> = {
  sm: 15,
  md: 18,
  lg: 20,
};

/* =========================================
   Reusable Sort Selector
========================================= */

export function SortSelect({
  value,
  options,
  onChange,

  label = "Sort by",
  placeholder = "Default order",

  showLabel = true,
  showIcon = true,

  disabled = false,
  isLoading = false,
  fullWidth = false,

  size = "md",

  className,
}: SortSelectProps) {
  /* =========================================
     Unique Component ID
  ========================================= */

  const selectId = useId();

  /* =========================================
     Normalize Sorting Options
  ========================================= */

  const uniqueOptions = Array.from(
    new Map(
      options.map((option) => [
        option.value,
        option,
      ])
    ).values()
  );

  const selectOptions = uniqueOptions.map(
    (option) => ({
      label: option.label,
      value: option.value,
      disabled: option.disabled,
    })
  );

  const hasDefaultOption =
    selectOptions.some(
      (option) => option.value === ""
    );

  if (!hasDefaultOption) {
    selectOptions.unshift({
      label: placeholder,
      value: "",
      disabled: false,
    });
  }

  /* =========================================
     Validate Current Value
  ========================================= */

  const currentValue = selectOptions.some(
    (option) => option.value === value
  )
    ? value
    : "";

  const isDisabled =
    disabled || isLoading;

  /* =========================================
     Handle Sorting Change
  ========================================= */

  function handleChange(
    nextValue: string
  ) {
    if (
      isDisabled ||
      nextValue === value
    ) {
      return;
    }

    const selectedOption =
      selectOptions.find(
        (option) =>
          option.value === nextValue
      );

    if (
      !selectedOption ||
      selectedOption.disabled
    ) {
      return;
    }

    onChange(nextValue);
  }

  /* =========================================
     Render Sort Selector
  ========================================= */

  return (
    <div
      className={cn(
        "min-w-0",
        fullWidth ? "w-full" : "w-auto",
        className
      )}
      aria-busy={isLoading}
    >
      {showLabel && (
        <label
          htmlFor={selectId}
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          {label}
        </label>
      )}

      <div className="relative">

        {showIcon && (
          <div className="pointer-events-none absolute inset-y-0 left-3 z-10 flex items-center">

            {isLoading ? (
              <LoaderCircle
                size={iconSizes[size]}
                className="animate-spin text-burgundy motion-reduce:animate-none"
                aria-hidden="true"
              />
            ) : (
              <ArrowDownUp
                size={iconSizes[size]}
                className="text-text-muted"
                aria-hidden="true"
              />
            )}

          </div>
        )}

        <Select
          id={selectId}

          value={currentValue}

          options={selectOptions}

          disabled={isDisabled}

          fullWidth={true}

          aria-label={label}

          onChange={(event) =>
            handleChange(
              event.target.value
            )
          }

          className={cn(
            sizeClasses[size],

            showIcon && "pl-10",

            "min-w-0",

            fullWidth
              ? "w-full"
              : "sm:min-w-[180px]"
          )}
        />

      </div>

      <span
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {isLoading ? "Sorting records..." : ""}
      </span>

    </div>
  );
}