"use client";

import {
  useId,
  useState,
} from "react";

import {
  Minus,
  Plus,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  getQuantityLimits,
  clampQuantity,
  increaseQuantity,
  decreaseQuantity,
} from "./quantity-utils";

/* =========================================
   Quantity Selector Types
========================================= */

export type QuantitySelectorSize =
  | "sm"
  | "md"
  | "lg";

export type QuantitySelectorVariant =
  | "default"
  | "outline"
  | "minimal"
  | "filled";

export interface QuantitySelectorProps {
  value?: number;

  defaultValue?: number;

  onChange?: (quantity: number) => void;

  min?: number;

  max?: number;

  step?: number;

  stockQuantity?: number;

  size?: QuantitySelectorSize;

  variant?: QuantitySelectorVariant;

  label?: string;

  name?: string;

  helperText?: string;

  error?: string;

  disabled?: boolean;

  readOnly?: boolean;

  isLoading?: boolean;

  allowManualInput?: boolean;

  showLabel?: boolean;

  showStock?: boolean;

  showLimits?: boolean;

  fullWidth?: boolean;

  className?: string;

  controlClassName?: string;
}

/* =========================================
   Size Configuration
========================================= */

const sizeClasses: Record<
  QuantitySelectorSize,
  {
    button: string;
    input: string;
    icon: string;
  }
> = {
  sm: {
    button: "h-9 w-9",
    input: "h-9 w-10 text-xs",
    icon: "h-3.5 w-3.5",
  },

  md: {
    button: "h-11 w-11",
    input: "h-11 w-12 text-sm",
    icon: "h-4 w-4",
  },

  lg: {
    button: "h-12 w-12",
    input: "h-12 w-16 text-base",
    icon: "h-5 w-5",
  },
};

/* =========================================
   Variant Configuration
========================================= */

const variantClasses: Record<
  QuantitySelectorVariant,
  string
> = {
  default:
    "border border-border bg-white",

  outline:
    "border border-burgundy bg-transparent",

  minimal:
    "border border-transparent bg-transparent",

  filled:
    "border border-transparent bg-surface-muted",
};

/* =========================================
   Quantity Selector
========================================= */

export function QuantitySelector({
  value,

  defaultValue = 1,

  onChange,

  min = 1,

  max = 99,

  step = 1,

  stockQuantity,

  size = "md",

  variant = "default",

  label = "Quantity",

  name,

  helperText,

  error,

  disabled = false,

  readOnly = false,

  isLoading = false,

  allowManualInput = true,

  showLabel = true,

  showStock = false,

  showLimits = false,

  fullWidth = false,

  className,

  controlClassName,
}: QuantitySelectorProps) {
  /* =========================================
     Component IDs
  ========================================= */

  const id = useId();

  const inputId = `${id}-quantity`;

  const errorId = `${id}-error`;

  const helperId = `${id}-helper`;

  /* =========================================
     Quantity State
  ========================================= */

  const limits = getQuantityLimits(
    min,
    max,
    stockQuantity
  );

  const isControlled =
    value !== undefined;

  const [internalValue, setInternalValue] =
    useState(() =>
      clampQuantity(
        defaultValue,
        limits.min,
        limits.max
      )
    );

  const [draftValue, setDraftValue] =
    useState<string | null>(null);

  const quantity = limits.isAvailable
    ? clampQuantity(
        isControlled
          ? value
          : internalValue,

        limits.min,

        limits.max
      )
    : 0;

  /* =========================================
     Component State
  ========================================= */

  const isDisabled =
    disabled ||
    isLoading ||
    !limits.isAvailable;

  const isInteractionDisabled =
    isDisabled || readOnly;

  const canDecrease =
    !isInteractionDisabled &&
    quantity > limits.min;

  const canIncrease =
    !isInteractionDisabled &&
    quantity < limits.max;

  const styles =
    sizeClasses[size];

  const hasStock =
    typeof stockQuantity === "number" &&
    Number.isFinite(stockQuantity);

  const availableStock =
    hasStock
      ? Math.max(
          0,
          Math.floor(stockQuantity ?? 0)
        )
      : 0;

  /* =========================================
     Update Quantity
  ========================================= */

  function updateQuantity(
    nextQuantity: number
  ) {
    if (isInteractionDisabled) {
      return;
    }

    const normalizedQuantity =
      clampQuantity(
        nextQuantity,
        limits.min,
        limits.max
      );

    if (!isControlled) {
      setInternalValue(
        normalizedQuantity
      );
    }

    if (normalizedQuantity !== quantity) {
      onChange?.(
        normalizedQuantity
      );
    }
  }

  /* =========================================
     Increase Quantity
  ========================================= */

  function handleIncrease() {
    if (!canIncrease) {
      return;
    }

    setDraftValue(null);

    updateQuantity(
      increaseQuantity(
        quantity,
        limits.max,
        step
      )
    );
  }

  /* =========================================
     Decrease Quantity
  ========================================= */

  function handleDecrease() {
    if (!canDecrease) {
      return;
    }

    setDraftValue(null);

    updateQuantity(
      decreaseQuantity(
        quantity,
        limits.min,
        step
      )
    );
  }

  /* =========================================
     Commit Manual Input
  ========================================= */

  function commitInput() {
    if (draftValue === null) {
      return;
    }

    const parsedQuantity =
      draftValue.trim() === ""
        ? quantity
        : Number(draftValue);

    if (Number.isFinite(parsedQuantity)) {
      updateQuantity(parsedQuantity);
    }

    setDraftValue(null);
  }

  /* =========================================
     Button Styles
  ========================================= */

  const buttonClasses = cn(
    "inline-flex shrink-0 items-center justify-center",
    "rounded-brand-sm text-burgundy",
    "transition-colors duration-150",
    "hover:bg-blush",
    "disabled:cursor-not-allowed",
    "disabled:opacity-35",
    "disabled:hover:bg-transparent",
    "motion-reduce:transition-none",

    styles.button
  );

  /* =========================================
     Component
  ========================================= */

  return (
    <div
      className={cn(
        "min-w-0 space-y-2",

        fullWidth
          ? "w-full"
          : "w-fit",

        className
      )}
    >
      {/* Quantity Label */}

      <label
        htmlFor={inputId}
        className={cn(
          "block text-sm font-medium text-text-primary",

          !showLabel && "sr-only"
        )}
      >
        {label}
      </label>

      {/* Quantity Controls */}

      <div className="flex flex-wrap items-center gap-3">
        <div
          role="group"
          aria-label={`${label} controls`}
          aria-busy={isLoading}
          className={cn(
            "inline-flex items-center",
            "overflow-hidden rounded-brand-md",
            "p-0.5",

            variantClasses[variant],

            fullWidth && "w-full",

            error &&
              "border-danger ring-1 ring-danger/20",

            isDisabled &&
              "opacity-60",

            controlClassName
          )}
        >
          {/* Decrease Button */}

          <button
            type="button"
            aria-label={`Decrease ${label.toLowerCase()}`}
            disabled={!canDecrease}
            onClick={handleDecrease}
            className={buttonClasses}
          >
            <Minus
              className={styles.icon}
              aria-hidden="true"
            />
          </button>

          {/* Quantity Input */}

          <input
            id={inputId}
            name={name}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="off"
            value={
              isInteractionDisabled
                ? String(quantity)
                : draftValue ??
                  String(quantity)
            }
            disabled={isDisabled}
            readOnly={
              readOnly ||
              !allowManualInput
            }
            aria-invalid={
              Boolean(error)
            }
            aria-describedby={
              [
                error ? errorId : null,
                helperText
                  ? helperId
                  : null,
              ]
                .filter(Boolean)
                .join(" ") || undefined
            }
            onChange={(event) => {
              const nextValue =
                event.target.value;

              if (/^\d*$/.test(nextValue)) {
                setDraftValue(nextValue);
              }
            }}
            onBlur={commitInput}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                commitInput();
              }

              if (event.key === "Escape") {
                setDraftValue(null);
              }

              if (
                event.key === "ArrowUp" &&
                allowManualInput &&
                !isInteractionDisabled
              ) {
                event.preventDefault();
                handleIncrease();
              }

              if (
                event.key === "ArrowDown" &&
                allowManualInput &&
                !isInteractionDisabled
              ) {
                event.preventDefault();
                handleDecrease();
              }
            }}
            className={cn(
              "min-w-0 bg-transparent",
              "text-center font-semibold",
              "tabular-nums text-text-primary",
              "outline-none",
              "focus-visible:ring-2",
              "focus-visible:ring-inset",
              "focus-visible:ring-burgundy",

              styles.input,

              fullWidth && "flex-1",

              (
                readOnly ||
                !allowManualInput
              ) && "cursor-default"
            )}
          />

          {/* Increase Button */}

          <button
            type="button"
            aria-label={`Increase ${label.toLowerCase()}`}
            disabled={!canIncrease}
            onClick={handleIncrease}
            className={buttonClasses}
          >
            {isLoading ? (
              <LoaderCircle
                className={cn(
                  styles.icon,
                  "animate-spin motion-reduce:animate-none"
                )}
                aria-hidden="true"
              />
            ) : (
              <Plus
                className={styles.icon}
                aria-hidden="true"
              />
            )}
          </button>
        </div>

        {/* Stock Information */}

        {showStock &&
          hasStock && (
            <span
              className={cn(
                "text-xs font-medium",

                !limits.isAvailable
                  ? "text-danger"
                  : availableStock <= 5
                    ? "text-warning"
                    : "text-success"
              )}
            >
              {availableStock === 0
                ? "Out of stock"
                : !limits.isAvailable
                  ? "Insufficient stock"
                  : availableStock <= 5
                    ? `Only ${availableStock} left`
                    : `${availableStock} available`}
            </span>
          )}
      </div>

      {/* Quantity Limits */}

      {showLimits &&
        limits.isAvailable && (
          <p className="text-xs text-text-muted">
            Minimum: {limits.min}
            {" · "}
            Maximum: {limits.max}
          </p>
        )}

      {/* Helper Text */}

      {helperText && (
        <p
          id={helperId}
          className="text-xs text-text-muted"
        >
          {helperText}
        </p>
      )}

      {/* Error Message */}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs text-danger"
        >
          <AlertCircle
            className="h-3.5 w-3.5 shrink-0"
            aria-hidden="true"
          />

          {error}
        </p>
      )}
    </div>
  );
}