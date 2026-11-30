"use client";

import { X } from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  FilterChipProps,
  FilterSize,
  FilterVariant,
} from "./types";

/* =========================================
   Component Sizes
========================================= */

const sizeClasses: Record<FilterSize, string> = {
  sm: "min-h-6 gap-1 px-2 py-1 text-xs",
  md: "min-h-8 gap-1.5 px-3 py-1.5 text-xs",
  lg: "min-h-10 gap-2 px-4 py-2 text-sm",
};

const iconSizes: Record<FilterSize, number> = {
  sm: 12,
  md: 14,
  lg: 16,
};

/* =========================================
   Component Variants
========================================= */

const variantClasses: Record<
  FilterVariant,
  string
> = {
  default:
    "border-transparent bg-blush text-burgundy",

  outline:
    "border-burgundy/30 bg-white text-burgundy",

  minimal:
    "border-transparent bg-surface-muted text-text-secondary",
};

/* =========================================
   Reusable Filter Chip
========================================= */

export function FilterChip({
  label,
  value,
  icon: Icon,

  removable = true,
  onRemove,

  disabled = false,

  size = "md",
  variant = "default",

  className,
}: FilterChipProps) {
  const hasValue =
    value !== undefined &&
    value.trim().length > 0;

  const displayText = hasValue
    ? `${label}: ${value}`
    : label;

  const canRemove =
    removable &&
    typeof onRemove === "function";

  /* =========================================
     Handle Filter Removal
  ========================================= */

  function handleRemove() {
    if (
      disabled ||
      !canRemove
    ) {
      return;
    }

    onRemove?.();
  }

  /* =========================================
     Render Component
  ========================================= */

  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center",
        "rounded-full border",
        "font-medium transition-colors",

        sizeClasses[size],

        variantClasses[variant],

        disabled && "opacity-50",

        className
      )}

      title={displayText}
    >
      {/* Optional Filter Icon */}

      {Icon && (
        <Icon
          size={iconSizes[size]}
          className="shrink-0"
          aria-hidden="true"
        />
      )}

      {/* Filter Label and Value */}

      <span className="min-w-0 break-words">

        <span>
          {label}
        </span>

        {hasValue && (
          <>
            <span className="opacity-70">
              {": "}
            </span>

            <span className="font-semibold">
              {value}
            </span>
          </>
        )}

      </span>

      {/* Remove Filter Button */}

      {canRemove && (
        <button
          type="button"

          disabled={disabled}

          onClick={handleRemove}

          aria-label={`Remove filter ${displayText}`}

          title={`Remove ${displayText}`}

          className={cn(
            "inline-flex shrink-0 items-center",
            "justify-center rounded-full p-1",

            "transition-colors",

            "hover:bg-burgundy/10",
            "hover:text-burgundy-dark",

            "focus-visible:outline-none",
            "focus-visible:ring-2",
            "focus-visible:ring-burgundy",

            "disabled:cursor-not-allowed",
            "disabled:opacity-50"
          )}
        >
          <X
            size={iconSizes[size]}
            aria-hidden="true"
          />
        </button>
      )}

    </span>
  );
}