"use client";

import {
  MessageSquare,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Skeleton } from "@/components/ui/skeleton";

import { EmptyState } from "@/components/ui/empty-state";

import { ErrorState } from "@/components/ui/error-state";

import { ReviewCard } from "./review-card";

import type {
  ReviewListProps,
} from "./types";

export function ReviewList({
  reviews,

  helpfulIds = [],

  helpfulLoadingIds = [],

  isLoading = false,

  skeletonCount = 3,

  error = null,

  showProductName = false,

  onRetry,

  onHelpful,

  onImageClick,

  className,
}: ReviewListProps) {
  const helpfulSet =
    new Set(helpfulIds);

  const loadingSet =
    new Set(helpfulLoadingIds);

  const resolvedSkeletonCount =
    Number.isFinite(skeletonCount)
      ? Math.min(
          20,
          Math.max(
            1,
            Math.floor(skeletonCount)
          )
        )
      : 3;

  /* Loading State */

  if (isLoading) {
    return (
      <section
        aria-busy="true"
        aria-label="Loading customer reviews"
        className={cn(
          "space-y-4",
          className
        )}
      >
        <span
          role="status"
          className="sr-only"
        >
          Loading customer reviews.
        </span>

        {Array.from(
          {
            length: resolvedSkeletonCount,
          },
          (_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="space-y-4 rounded-brand-lg border border-border bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <Skeleton
                  variant="circle"
                  className="h-11 w-11 shrink-0"
                />

                <div className="flex-1 space-y-2">
                  <Skeleton
                    variant="text"
                    className="h-4 w-32"
                  />

                  <Skeleton
                    variant="text"
                    className="h-3 w-24"
                  />
                </div>
              </div>

              <Skeleton
                variant="text"
                className="h-4 w-28"
              />

              <Skeleton
                variant="text"
                className="h-4 w-1/2"
              />

              <Skeleton
                variant="text"
                className="h-3 w-full"
              />

              <Skeleton
                variant="text"
                className="h-3 w-3/4"
              />
            </div>
          )
        )}
      </section>
    );
  }

  /* Error State */

  if (error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load reviews"
          description={error}
          onRetry={onRetry}
          retryText="Try Again"
        />
      </div>
    );
  }

  /* Empty State */

  if (reviews.length === 0) {
    return (
      <div className={className}>
        <EmptyState
          title="No reviews yet"
          description="Customer reviews will appear here once they are submitted."
          icon={MessageSquare}
          size="md"
        />
      </div>
    );
  }

  /* Review Cards */

  return (
    <section
      aria-label="Customer reviews"
      className={cn(
        "space-y-4",
        className
      )}
    >
      {reviews.map((review) => (
        <ReviewCard
          key={review.id}
          review={review}
          isHelpful={
            helpfulSet.has(review.id)
          }
          isHelpfulLoading={
            loadingSet.has(review.id)
          }
          showProductName={
            showProductName
          }
          onHelpful={onHelpful}
          onImageClick={onImageClick}
        />
      ))}
    </section>
  );
}