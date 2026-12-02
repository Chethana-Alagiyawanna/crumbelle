import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  normalizeRating,
  normalizeReviewCount,
} from "./rating-utils";

import type {
  StarRatingProps,
  RatingSize,
} from "./types";

const starSizes: Record<
  RatingSize,
  string
> = {
  xs: "h-3 w-3",
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
  xl: "h-7 w-7",
};

export function StarRating({
  rating,

  reviewCount,

  size = "md",

  showValue = true,

  showCount = true,

  showEmptyLabel = true,

  emptyLabel = "No reviews yet",

  className,
}: StarRatingProps) {
  const normalizedRating =
    normalizeRating(rating);

  const count =
    reviewCount === undefined
      ? undefined
      : normalizeReviewCount(reviewCount);

  if (
    showEmptyLabel &&
    (
      count === 0 ||
      normalizedRating === 0
    )
  ) {
    return (
      <span
        className={cn(
          "text-xs text-text-muted",
          className
        )}
      >
        {emptyLabel}
      </span>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1.5",
        className
      )}
    >
      <div
        role="img"
        aria-label={`${normalizedRating.toFixed(1)} out of 5 stars`}
        className="flex items-center gap-0.5"
      >
        {Array.from(
          { length: 5 },
          (_, index) => {
            const fillPercentage =
              Math.min(
                100,
                Math.max(
                  0,
                  (
                    normalizedRating -
                    index
                  ) * 100
                )
              );

            return (
              <span
                key={index}
                className={cn(
                  "relative inline-block shrink-0",
                  starSizes[size]
                )}
                aria-hidden="true"
              >
                <Star
                  className={cn(
                    "absolute inset-0 text-border",
                    starSizes[size]
                  )}
                />

                <span
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{
                    width: `${fillPercentage}%`,
                  }}
                >
                  <Star
                    className={cn(
                      "max-w-none fill-gold text-gold-dark",
                      starSizes[size]
                    )}
                  />
                </span>
              </span>
            );
          }
        )}
      </div>

      {showValue && (
        <span className="text-xs font-medium tabular-nums text-text-primary">
          {normalizedRating.toFixed(1)}
        </span>
      )}

      {showCount &&
        count !== undefined && (
          <span className="text-xs text-text-muted">
            ({count})
          </span>
        )}
    </div>
  );
}