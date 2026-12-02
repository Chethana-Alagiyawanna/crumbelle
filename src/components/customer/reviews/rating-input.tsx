"use client";

import {
  useId,
  useState,
} from "react";

import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  RATING_VALUES,
  RATING_DESCRIPTIONS,
  getRatingDescription,
} from "./rating-utils";

import type {
  RatingInputProps,
  RatingSize,
} from "./types";

const starSizes: Record<
  RatingSize,
  string
> = {
  xs: "h-4 w-4",
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
  xl: "h-10 w-10",
};

export function RatingInput({
  value,

  onChange,

  label = "Your rating",

  name,

  size = "lg",

  disabled = false,

  required = false,

  error,

  showLabel = true,

  showDescription = true,

  className,
}: RatingInputProps) {
  const id = useId();

  const groupName =
    name ?? `${id}-rating`;

  const [hoveredRating, setHoveredRating] =
    useState<number | null>(null);

  const displayedRating =
    hoveredRating ?? value;

  return (
    <fieldset
      disabled={disabled}
      aria-describedby={
        error
          ? `${id}-error`
          : undefined
      }
      className={cn(
        "min-w-0 space-y-2",

        disabled && "opacity-60",

        className
      )}
    >
      <legend
        className={cn(
          "text-sm font-medium text-text-primary",

          !showLabel && "sr-only"
        )}
      >
        {label}

        {required && (
          <span className="ml-1 text-danger">
            *
          </span>
        )}
      </legend>

      <div
        className="flex flex-wrap items-center gap-1"
        onMouseLeave={() =>
          setHoveredRating(null)
        }
      >
        {RATING_VALUES.map((rating) => (
          <label
            key={rating}
            className={cn(
              "relative inline-flex",

              disabled
                ? "cursor-not-allowed"
                : "cursor-pointer"
            )}
            onMouseEnter={() => {
              if (!disabled) {
                setHoveredRating(rating);
              }
            }}
          >
            <input
              type="radio"
              name={groupName}
              value={rating}
              checked={value === rating}
              required={required}
              disabled={disabled}
              onChange={() =>
                onChange(rating)
              }
              aria-label={`${rating} stars — ${RATING_DESCRIPTIONS[rating]}`}
              className="peer sr-only"
            />

            <span
              className={cn(
                "inline-flex min-h-11 min-w-11 items-center justify-center",
                "rounded-brand-sm p-1",
                "transition-transform duration-150",
                "peer-focus-visible:ring-2",
                "peer-focus-visible:ring-burgundy",
                "peer-focus-visible:ring-offset-2",
                "motion-reduce:transition-none",

                !disabled &&
                  "hover:scale-110 motion-reduce:transform-none"
              )}
            >
              <Star
                className={cn(
                  starSizes[size],

                  rating <= displayedRating
                    ? "fill-gold text-gold-dark"
                    : "text-border"
                )}
                aria-hidden="true"
              />
            </span>
          </label>
        ))}
      </div>

      {showDescription && (
        <p
          className={cn(
            "text-sm font-medium",

            displayedRating > 0
              ? "text-burgundy"
              : "text-text-muted"
          )}
        >
          {getRatingDescription(
            displayedRating
          )}
        </p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs text-danger"
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}