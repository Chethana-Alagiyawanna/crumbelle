"use client";

import { useId } from "react";

import {
  Wallet,
  X,
  LoaderCircle,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

import type {
  PriceRange,
  PriceRangePreset,
  PriceRangeFilterProps,
  FilterSize,
} from "./types";

import {
  EMPTY_PRICE_RANGE,
  areFilterValuesEqual,
  formatPriceRange,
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
   Default Price Presets
========================================= */

export function getDefaultPriceRangePresets():
  PriceRangePreset[] {
  return [
    {
      label: "Under 2,500",
      value: {
        min: null,
        max: 2500,
      },
    },
    {
      label: "2,500 - 5,000",
      value: {
        min: 2500,
        max: 5000,
      },
    },
    {
      label: "5,000 - 10,000",
      value: {
        min: 5000,
        max: 10000,
      },
    },
    {
      label: "10,000 - 20,000",
      value: {
        min: 10000,
        max: 20000,
      },
    },
    {
      label: "20,000 and above",
      value: {
        min: 20000,
        max: null,
      },
    },
  ];
}

/* =========================================
   Reusable Price Range Filter
========================================= */

export function PriceRangeFilter({
  value,
  onChange,

  min = 0,
  max = 50000,
  step = 100,

  label = "Price Range",

  minLabel = "Minimum price",
  maxLabel = "Maximum price",

  currency = "LKR",
  currencySymbol = "Rs.",

  presets,

  showSlider = true,
  showInputs = true,
  showPresets = true,
  showClearButton = true,

  disabled = false,
  isLoading = false,

  size = "md",

  className,
}: PriceRangeFilterProps) {
  /* =========================================
     Component IDs
  ========================================= */

  const componentId = useId();

  const minId = `${componentId}-min`;
  const maxId = `${componentId}-max`;
  const errorId = `${componentId}-error`;

  /* =========================================
     Validate Configuration
  ========================================= */

  const hasInvalidConfiguration =
    !Number.isFinite(min) ||
    !Number.isFinite(max) ||
    min < 0 ||
    max <= min;

  const minimum = hasInvalidConfiguration
    ? 0
    : min;

  const maximum = hasInvalidConfiguration
    ? 50000
    : max;

  const normalizedStep =
    Number.isFinite(step) && step > 0
      ? Math.min(step, maximum - minimum)
      : Math.min(100, maximum - minimum);

  const isDisabled =
    disabled ||
    isLoading ||
    hasInvalidConfiguration;

  /* =========================================
     Currency Formatter
  ========================================= */

  function formatAmount(
    amount: number
  ): string {
    return `${currencySymbol} ${amount.toLocaleString(
      "en-LK",
      {
        maximumFractionDigits: 2,
      }
    )}`;
  }

  /* =========================================
     Validate Price Range
  ========================================= */

  function getRangeError(
    range: PriceRange
  ): string | null {
    if (hasInvalidConfiguration) {
      return "Invalid price range configuration.";
    }

    const prices = [
      range.min,
      range.max,
    ];

    for (const price of prices) {
      if (price === null) {
        continue;
      }

      if (!Number.isFinite(price)) {
        return "Enter a valid price.";
      }

      if (price < minimum) {
        return `Price cannot be less than ${formatAmount(
          minimum
        )}.`;
      }

      if (price > maximum) {
        return `Price cannot exceed ${formatAmount(
          maximum
        )}.`;
      }
    }

    if (
      range.min !== null &&
      range.max !== null &&
      range.min > range.max
    ) {
      return "Minimum price cannot exceed maximum price.";
    }

    return null;
  }

  const rangeError =
    getRangeError(value);

  const hasSelection =
    value.min !== null ||
    value.max !== null;

  /* =========================================
     Normalize Slider Values
  ========================================= */

  function clampPrice(
    amount: number
  ): number {
    if (!Number.isFinite(amount)) {
      return minimum;
    }

    return Math.min(
      maximum,
      Math.max(minimum, amount)
    );
  }

  const selectedMin = clampPrice(
    value.min ?? minimum
  );

  const selectedMax = clampPrice(
    value.max ?? maximum
  );

  const sliderMin = Math.min(
    selectedMin,
    selectedMax
  );

  const sliderMax = Math.max(
    selectedMin,
    selectedMax
  );

  /* =========================================
     Slider Progress Percentages
  ========================================= */

  const totalRange =
    maximum - minimum;

  const minPercentage =
    ((sliderMin - minimum) /
      totalRange) *
    100;

  const maxPercentage =
    ((sliderMax - minimum) /
      totalRange) *
    100;

  /* =========================================
     Update Price Range
  ========================================= */

  function updateRange(
    nextRange: PriceRange
  ) {
    if (isDisabled) {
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
     Parse Numeric Input
  ========================================= */

  function parsePrice(
    input: string
  ): number | null {
    if (input.trim() === "") {
      return null;
    }

    const parsedValue =
      Number(input);

    return Number.isFinite(parsedValue)
      ? parsedValue
      : null;
  }

  /* =========================================
     Handle Minimum Input
  ========================================= */

  function handleMinChange(
    nextValue: string
  ) {
    updateRange({
      min: parsePrice(nextValue),
      max: value.max,
    });
  }

  /* =========================================
     Handle Maximum Input
  ========================================= */

  function handleMaxChange(
    nextValue: string
  ) {
    updateRange({
      min: value.min,
      max: parsePrice(nextValue),
    });
  }

  /* =========================================
     Handle Minimum Slider
  ========================================= */

  function handleMinSlider(
    nextValue: number
  ) {
    const nextMin = Math.min(
      clampPrice(nextValue),
      sliderMax
    );

    updateRange({
      min: nextMin,
      max: sliderMax,
    });
  }

  /* =========================================
     Handle Maximum Slider
  ========================================= */

  function handleMaxSlider(
    nextValue: number
  ) {
    const nextMax = Math.max(
      clampPrice(nextValue),
      sliderMin
    );

    updateRange({
      min: sliderMin,
      max: nextMax,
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
      ...EMPTY_PRICE_RANGE,
    });
  }

  /* =========================================
     Available Price Presets
  ========================================= */

  const availablePresets =
    presets ??
    getDefaultPriceRangePresets();

  /* =========================================
     Handle Price Preset
  ========================================= */

  function handlePreset(
    preset: PriceRangePreset
  ) {
    if (
      isDisabled ||
      getRangeError(preset.value)
    ) {
      return;
    }

    updateRange({
      ...preset.value,
    });
  }

  /* =========================================
     Slider Styling
  ========================================= */

  const sliderClasses = cn(
    "pointer-events-none absolute inset-0",
    "h-2 w-full appearance-none bg-transparent",

    "[&::-webkit-slider-thumb]:pointer-events-auto",
    "[&::-webkit-slider-thumb]:h-5",
    "[&::-webkit-slider-thumb]:w-5",
    "[&::-webkit-slider-thumb]:appearance-none",
    "[&::-webkit-slider-thumb]:rounded-full",
    "[&::-webkit-slider-thumb]:border-2",
    "[&::-webkit-slider-thumb]:border-white",
    "[&::-webkit-slider-thumb]:bg-burgundy",
    "[&::-webkit-slider-thumb]:shadow-brand-sm",
    "[&::-webkit-slider-thumb]:cursor-grab",

    "[&::-moz-range-thumb]:pointer-events-auto",
    "[&::-moz-range-thumb]:h-5",
    "[&::-moz-range-thumb]:w-5",
    "[&::-moz-range-thumb]:rounded-full",
    "[&::-moz-range-thumb]:border-2",
    "[&::-moz-range-thumb]:border-white",
    "[&::-moz-range-thumb]:bg-burgundy",
    "[&::-moz-range-thumb]:cursor-grab",

    "focus-visible:outline-none",

    "focus-visible:[&::-webkit-slider-thumb]:ring-2",
    "focus-visible:[&::-webkit-slider-thumb]:ring-gold",

    "focus-visible:[&::-moz-range-thumb]:ring-2",
    "focus-visible:[&::-moz-range-thumb]:ring-gold",

    "disabled:opacity-50",
    "disabled:[&::-webkit-slider-thumb]:cursor-not-allowed",
    "disabled:[&::-moz-range-thumb]:cursor-not-allowed"
  );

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
        "min-w-0 space-y-4",
        disabled && "opacity-60",
        className
      )}
    >
      <legend className="sr-only">
        {label}
      </legend>

      {/* Component Header */}

      <div className="flex flex-wrap items-center justify-between gap-2">

        <div className="flex items-center gap-2">

          <Wallet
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

      {/* Minimum and Maximum Inputs */}

      {showInputs && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          <Input
            id={minId}

            type="number"

            inputMode="decimal"

            label={minLabel}

            value={value.min ?? ""}

            placeholder={String(minimum)}

            min={minimum}

            max={maximum}

            step="any"

            disabled={isDisabled}

            leftIcon={
              <span className="text-xs text-text-muted">
                {currencySymbol}
              </span>
            }

            onChange={(event) =>
              handleMinChange(
                event.target.value
              )
            }

            aria-invalid={Boolean(rangeError)}

            aria-describedby={
              rangeError ? errorId : undefined
            }

            className={cn(
              "min-w-0 pl-12",
              sizeClasses[size]
            )}
          />

          <Input
            id={maxId}

            type="number"

            inputMode="decimal"

            label={maxLabel}

            value={value.max ?? ""}

            placeholder={String(maximum)}

            min={minimum}

            max={maximum}

            step="any"

            disabled={isDisabled}

            leftIcon={
              <span className="text-xs text-text-muted">
                {currencySymbol}
              </span>
            }

            onChange={(event) =>
              handleMaxChange(
                event.target.value
              )
            }

            aria-invalid={Boolean(rangeError)}

            aria-describedby={
              rangeError ? errorId : undefined
            }

            className={cn(
              "min-w-0 pl-12",
              sizeClasses[size]
            )}
          />

        </div>
      )}

      {/* Dual Range Slider */}

      {showSlider && (
        <div className="space-y-3">

          <div className="flex items-center justify-between gap-2 text-xs font-medium text-burgundy">

            <span>
              {formatAmount(sliderMin)}
            </span>

            <span>
              {formatAmount(sliderMax)}
            </span>

          </div>

          <div className="px-2.5 py-3">

            <div className="relative h-2">

              {/* Background Track */}

              <div className="absolute inset-0 rounded-full bg-border" />

              {/* Selected Price Track */}

              <div
                className="absolute h-full rounded-full bg-burgundy"

                style={{
                  left: `${minPercentage}%`,

                  width: `${
                    maxPercentage -
                    minPercentage
                  }%`,
                }}
              />

              {/* Minimum Price Slider */}

              <input
                type="range"

                min={minimum}

                max={maximum}

                step={normalizedStep}

                value={sliderMin}

                disabled={isDisabled}

                aria-label="Minimum price slider"

                aria-valuetext={
                  formatAmount(sliderMin)
                }

                onChange={(event) =>
                  handleMinSlider(
                    Number(event.target.value)
                  )
                }

                className={sliderClasses}

                style={{
                  zIndex:
                    sliderMin >=
                    maximum - normalizedStep
                      ? 5
                      : 3,
                }}
              />

              {/* Maximum Price Slider */}

              <input
                type="range"

                min={minimum}

                max={maximum}

                step={normalizedStep}

                value={sliderMax}

                disabled={isDisabled}

                aria-label="Maximum price slider"

                aria-valuetext={
                  formatAmount(sliderMax)
                }

                onChange={(event) =>
                  handleMaxSlider(
                    Number(event.target.value)
                  )
                }

                className={sliderClasses}

                style={{
                  zIndex: 4,
                }}
              />

            </div>

          </div>

          {/* Slider Limits */}

          <div className="flex items-center justify-between gap-2 text-xs text-text-muted">

            <span>
              {formatAmount(minimum)}
            </span>

            <span>
              {formatAmount(maximum)}
            </span>

          </div>

        </div>
      )}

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

      {/* Quick Price Presets */}

      {showPresets &&
        availablePresets.length > 0 && (
          <div className="space-y-2">

            <p className="text-xs font-medium text-text-muted">
              Quick price ranges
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

      {/* Selected Price Summary */}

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
          <Wallet
            size={15}
            className="shrink-0"
            aria-hidden="true"
          />

          <span>
            {formatPriceRange(
              value,
              currency
            )}
          </span>

        </div>
      )}

      <span
        role="status"

        aria-live="polite"

        className="sr-only"
      >
        {isLoading
          ? "Loading price filters..."
          : ""}
      </span>

    </fieldset>
  );
}