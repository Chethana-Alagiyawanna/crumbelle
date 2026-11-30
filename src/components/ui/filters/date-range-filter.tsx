"use client";

import { useId } from "react";

import {
  CalendarDays,
  CalendarRange,
  X,
  LoaderCircle,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

import type {
  DateRange,
  DateRangePreset,
  DateRangeFilterProps,
  FilterSize,
} from "./types";

import {
  EMPTY_DATE_RANGE,
  isValidDateString,
  normalizeDateRange,
  areFilterValuesEqual,
  formatDateRange,
  getDateKey,
} from "./filter-utils";

/* =========================================
   Component Sizes
========================================= */

const sizeClasses: Record<FilterSize, string> = {
  sm: "h-9 text-xs",
  md: "h-11 text-sm",
  lg: "h-12 text-base",
};

/* =========================================
   Convert Date to UTC Date Key
========================================= */

function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/* =========================================
   Add Calendar Days
========================================= */

function addDays(
  dateKey: string,
  days: number
): string {
  const date = new Date(
    `${dateKey}T00:00:00Z`
  );

  date.setUTCDate(
    date.getUTCDate() + days
  );

  return toDateKey(date);
}

/* =========================================
   Generate Default Date Presets
========================================= */

export function getDefaultDateRangePresets(
  referenceDate: Date = new Date()
): DateRangePreset[] {
  const today = getDateKey(
    referenceDate,
    "Asia/Colombo"
  );

  if (!today) {
    return [];
  }

  const yesterday = addDays(today, -1);

  const currentDate = new Date(
    `${today}T00:00:00Z`
  );

  const currentYear =
    currentDate.getUTCFullYear();

  const currentMonth =
    currentDate.getUTCMonth();

  const firstDayOfMonth = toDateKey(
    new Date(
      Date.UTC(
        currentYear,
        currentMonth,
        1
      )
    )
  );

  const firstDayOfLastMonth = toDateKey(
    new Date(
      Date.UTC(
        currentYear,
        currentMonth - 1,
        1
      )
    )
  );

  const lastDayOfLastMonth = toDateKey(
    new Date(
      Date.UTC(
        currentYear,
        currentMonth,
        0
      )
    )
  );

  const firstDayOfYear = toDateKey(
    new Date(
      Date.UTC(
        currentYear,
        0,
        1
      )
    )
  );

  return [
    {
      label: "Today",
      value: {
        from: today,
        to: today,
      },
    },
    {
      label: "Yesterday",
      value: {
        from: yesterday,
        to: yesterday,
      },
    },
    {
      label: "Last 7 Days",
      value: {
        from: addDays(today, -6),
        to: today,
      },
    },
    {
      label: "Last 30 Days",
      value: {
        from: addDays(today, -29),
        to: today,
      },
    },
    {
      label: "Last 90 Days",
      value: {
        from: addDays(today, -89),
        to: today,
      },
    },
    {
      label: "This Month",
      value: {
        from: firstDayOfMonth,
        to: today,
      },
    },
    {
      label: "Last Month",
      value: {
        from: firstDayOfLastMonth,
        to: lastDayOfLastMonth,
      },
    },
    {
      label: "This Year",
      value: {
        from: firstDayOfYear,
        to: today,
      },
    },
  ];
}

/* =========================================
   Reusable Date Range Filter
========================================= */

export function DateRangeFilter({
  value,
  onChange,

  label = "Date Range",

  fromLabel = "From date",
  toLabel = "To date",

  minDate,
  maxDate,

  presets,

  showPresets = true,
  showClearButton = true,

  disabled = false,
  isLoading = false,

  size = "md",

  className,
}: DateRangeFilterProps) {
  /* =========================================
     Component IDs
  ========================================= */

  const componentId = useId();

  const fromId = `${componentId}-from`;
  const toId = `${componentId}-to`;
  const errorId = `${componentId}-error`;

  /* =========================================
     Validate Date Restrictions
  ========================================= */

  const validMinDate =
    isValidDateString(minDate)
      ? minDate
      : undefined;

  const validMaxDate =
    isValidDateString(maxDate)
      ? maxDate
      : undefined;

  const hasInvalidRestrictions =
    Boolean(
      validMinDate &&
      validMaxDate &&
      validMinDate > validMaxDate
    );

  const isDisabled =
    disabled ||
    isLoading ||
    hasInvalidRestrictions;

  /* =========================================
     Current Date Range
  ========================================= */

  const from = isValidDateString(value.from)
    ? value.from
    : null;

  const to = isValidDateString(value.to)
    ? value.to
    : null;

  const hasSelection =
    from !== null || to !== null;

  /* =========================================
     Date Range Validation
  ========================================= */

  function getRangeError(
    range: DateRange
  ): string | null {
    if (hasInvalidRestrictions) {
      return "Invalid minimum and maximum date configuration.";
    }

    if (
      range.from !== null &&
      !isValidDateString(range.from)
    ) {
      return "Enter a valid start date.";
    }

    if (
      range.to !== null &&
      !isValidDateString(range.to)
    ) {
      return "Enter a valid end date.";
    }

    if (
      range.from &&
      range.to &&
      range.from > range.to
    ) {
      return "The start date cannot be after the end date.";
    }

    const dates = [
      range.from,
      range.to,
    ];

    for (const date of dates) {
      if (!date) {
        continue;
      }

      if (
        validMinDate &&
        date < validMinDate
      ) {
        return `Dates cannot be earlier than ${validMinDate}.`;
      }

      if (
        validMaxDate &&
        date > validMaxDate
      ) {
        return `Dates cannot be later than ${validMaxDate}.`;
      }
    }

    return null;
  }

  const rangeError =
    getRangeError(value);

  /* =========================================
     Update Date Range
  ========================================= */

  function updateRange(
    nextRange: DateRange
  ) {
    if (isDisabled) {
      return;
    }

    if (getRangeError(nextRange)) {
      return;
    }

    if (
      areFilterValuesEqual(
        value,
        nextRange
      )
    ) {
      return;
    }

    onChange(nextRange);
  }

  /* =========================================
     Handle Start Date
  ========================================= */

  function handleFromChange(
    nextValue: string
  ) {
    if (
      nextValue &&
      !isValidDateString(nextValue)
    ) {
      return;
    }

    updateRange({
      from: nextValue || null,
      to,
    });
  }

  /* =========================================
     Handle End Date
  ========================================= */

  function handleToChange(
    nextValue: string
  ) {
    if (
      nextValue &&
      !isValidDateString(nextValue)
    ) {
      return;
    }

    updateRange({
      from,
      to: nextValue || null,
    });
  }

  /* =========================================
     Handle Clear
  ========================================= */

  function handleClear() {
    if (isDisabled) {
      return;
    }

    onChange({
      ...EMPTY_DATE_RANGE,
    });
  }

  /* =========================================
     Available Date Presets
  ========================================= */

  const availablePresets =
    presets ?? getDefaultDateRangePresets();

  /* =========================================
     Handle Preset Selection
  ========================================= */

  function handlePreset(
    preset: DateRangePreset
  ) {
    if (
      isDisabled ||
      getRangeError(preset.value)
    ) {
      return;
    }

    updateRange(
      normalizeDateRange(preset.value)
    );
  }

  /* =========================================
     Dynamic Input Restrictions
  ========================================= */

  const fromMaxDate =
    to && validMaxDate
      ? to < validMaxDate
        ? to
        : validMaxDate
      : to ?? validMaxDate;

  const toMinDate =
    from && validMinDate
      ? from > validMinDate
        ? from
        : validMinDate
      : from ?? validMinDate;

  /* =========================================
     Render Component
  ========================================= */

  return (
    <fieldset
      disabled={isDisabled}

      aria-busy={isLoading}

      aria-describedby={
        rangeError ? errorId : undefined
      }

      className={cn(
        "min-w-0 space-y-3",
        disabled && "opacity-60",
        className
      )}
    >
      {/* Accessible Group Label */}

      <legend className="sr-only">
        {label}
      </legend>

      {/* Component Header */}

      <div className="flex flex-wrap items-center justify-between gap-2">

        <div className="flex items-center gap-2">

          <CalendarRange
            size={17}
            className="text-burgundy"
            aria-hidden="true"
          />

          <span className="text-sm font-medium text-text-primary">
            {label}
          </span>

          {isLoading && (
            <LoaderCircle
              size={15}
              className="animate-spin text-burgundy motion-reduce:animate-none"
              aria-hidden="true"
            />
          )}

        </div>

        {showClearButton &&
          hasSelection && (
            <Button
              type="button"

              variant="ghost"

              size="sm"

              disabled={isDisabled}

              onClick={handleClear}

              className="h-auto px-2 py-1 text-xs"
            >
              <X
                size={13}
                aria-hidden="true"
              />

              Clear
            </Button>
          )}

      </div>

      {/* Date Inputs */}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        <Input
          id={fromId}

          type="date"

          label={fromLabel}

          value={from ?? ""}

          min={validMinDate}

          max={fromMaxDate}

          disabled={isDisabled}

          onChange={(event) =>
            handleFromChange(
              event.target.value
            )
          }

          aria-invalid={
            Boolean(rangeError)
          }

          className={cn(
            "min-w-0",
            sizeClasses[size]
          )}
        />

        <Input
          id={toId}

          type="date"

          label={toLabel}

          value={to ?? ""}

          min={toMinDate}

          max={validMaxDate}

          disabled={isDisabled}

          onChange={(event) =>
            handleToChange(
              event.target.value
            )
          }

          aria-invalid={
            Boolean(rangeError)
          }

          className={cn(
            "min-w-0",
            sizeClasses[size]
          )}
        />

      </div>

      {/* Validation Message */}

      {rangeError && (
        <p
          id={errorId}

          role="alert"

          className="text-xs text-danger"
        >
          {rangeError}
        </p>
      )}

      {/* Date Range Presets */}

      {showPresets &&
        availablePresets.length > 0 && (
          <div className="space-y-2">

            <p className="text-xs font-medium text-text-muted">
              Quick date ranges
            </p>

            <div className="flex flex-wrap gap-2">

              {availablePresets.map(
                (preset, index) => {
                  const isActive =
                    areFilterValuesEqual(
                      value,
                      preset.value
                    );

                  const isPresetDisabled =
                    isDisabled ||
                    Boolean(
                      getRangeError(
                        preset.value
                      )
                    );

                  return (
                    <button
                      key={`${preset.label}-${index}`}

                      type="button"

                      disabled={
                        isPresetDisabled
                      }

                      aria-pressed={isActive}

                      onClick={() =>
                        handlePreset(preset)
                      }

                      className={cn(
                        "rounded-brand-sm border",
                        "px-3 py-1.5 text-xs",
                        "font-medium transition-colors",

                        isActive
                          ? "border-burgundy bg-burgundy text-white"
                          : "border-border bg-white text-text-secondary hover:border-burgundy hover:text-burgundy",

                        "disabled:cursor-not-allowed",
                        "disabled:opacity-50"
                      )}
                    >
                      {preset.label}
                    </button>
                  );
                }
              )}

            </div>

          </div>
        )}

      {/* Selected Date Summary */}

      {hasSelection && !rangeError && (
        <div
          role="status"

          aria-live="polite"

          className={cn(
            "flex items-center gap-2",
            "rounded-brand-md bg-blush/50",
            "px-3 py-2",
            "text-xs text-burgundy"
          )}
        >
          <CalendarDays
            size={15}
            className="shrink-0"
            aria-hidden="true"
          />

          <span>
            {formatDateRange({
              from,
              to,
            })}
          </span>

        </div>
      )}

      <span
        role="status"

        aria-live="polite"

        className="sr-only"
      >
        {isLoading
          ? "Loading date filters..."
          : ""}
      </span>

    </fieldset>
  );
}