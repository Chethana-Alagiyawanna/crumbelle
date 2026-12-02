"use client";

import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

import { StarRating } from "./star-rating";

import {
  normalizeRating,
  normalizeReviewCount,
  calculateRatingPercentage,
} from "./rating-utils";

import type {
  RatingSummaryProps,
  RatingValue,
} from "./types";

const descendingRatings: RatingValue[] = [
  5, 4, 3, 2, 1,
];

export function RatingSummary({
  averageRating,

  totalReviews,

  distribution,

  selectedRating = null,

  onRatingSelect,

  className,
}: RatingSummaryProps) {
  const average =
    normalizeRating(averageRating);

  const total =
    normalizeReviewCount(totalReviews);

  return (
    <section
      aria-label="Customer rating summary"
      className={cn(
        "rounded-brand-lg border border-border",
        "bg-white p-5 shadow-brand-sm sm:p-6",
        className
      )}
    >
      <h3 className="mb-5 font-serif text-xl font-semibold text-burgundy">
        Customer Reviews
      </h3>

      <div className="grid gap-6 sm:grid-cols-[150px_1fr] sm:items-center">
        {/* Average Rating */}

        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <span className="text-5xl font-semibold tabular-nums text-burgundy">
            {average.toFixed(1)}
          </span>

          <StarRating
            rating={average}
            size="lg"
            showValue={false}
            showCount={false}
            showEmptyLabel={false}
          />

          <p className="text-xs text-text-muted">
            Based on {total}{" "}

            {total === 1
              ? "review"
              : "reviews"}
          </p>
        </div>

        {/* Rating Distribution */}

        <div className="space-y-2">
          {descendingRatings.map(
            (rating) => {
              const count =
                normalizeReviewCount(
                  distribution[rating]
                );

              const percentage =
                calculateRatingPercentage(
                  count,
                  total
                );

              const isSelected =
                selectedRating === rating;

              const content = (
                <>
                  <span className="w-3 text-xs font-medium">
                    {rating}
                  </span>

                  <Star
                    className="h-3.5 w-3.5 shrink-0 fill-gold text-gold-dark"
                    aria-hidden="true"
                  />

                  <span
                    className="h-2 flex-1 overflow-hidden rounded-full bg-border-light"
                    aria-hidden="true"
                  >
                    <span
                      className="block h-full rounded-full bg-gold transition-all motion-reduce:transition-none"
                      style={{
                        width: `${percentage}%`,
                      }}
                    />
                  </span>

                  <span className="w-9 text-right text-xs tabular-nums text-text-muted">
                    {count}
                  </span>
                </>
              );

              const rowClasses = cn(
                "flex w-full items-center gap-2",
                "rounded-brand-sm p-1.5",

                isSelected &&
                  "bg-blush",

                onRatingSelect &&
                  "transition-colors hover:bg-blush/60"
              );

              return onRatingSelect ? (
                <button
                  key={rating}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${rating} stars, ${count} reviews`}
                  onClick={() =>
                    onRatingSelect(
                      isSelected
                        ? null
                        : rating
                    )
                  }
                  className={rowClasses}
                >
                  {content}
                </button>
              ) : (
                <div
                  key={rating}
                  className={rowClasses}
                  aria-label={`${rating} stars, ${count} reviews`}
                >
                  {content}
                </div>
              );
            }
          )}

          {selectedRating !== null &&
            onRatingSelect && (
              <button
                type="button"
                onClick={() =>
                  onRatingSelect(null)
                }
                className="text-xs font-medium text-burgundy hover:underline"
              >
                Clear rating filter
              </button>
            )}
        </div>
      </div>
    </section>
  );
}