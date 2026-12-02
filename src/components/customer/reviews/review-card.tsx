"use client";

import { useState } from "react";

import {
  BadgeCheck,
  ThumbsUp,
  MessageCircle,
  LoaderCircle,
} from "lucide-react";

import {
  cn,
  formatDate,
} from "@/lib/utils";

import { StarRating } from "./star-rating";

import {
  getCustomerInitials,
  normalizeReviewCount,
} from "./rating-utils";

import type {
  ReviewCardProps,
} from "./types";

export function ReviewCard({
  review,

  isHelpful = false,

  isHelpfulLoading = false,

  showProductName = false,

  showImages = true,

  showAdminReply = true,

  onHelpful,

  onImageClick,

  className,
}: ReviewCardProps) {
  const [failedAvatar, setFailedAvatar] =
    useState<string | null>(null);

  const avatarAvailable =
    Boolean(review.customerAvatar) &&
    failedAvatar !== review.customerAvatar;

  const helpfulCount =
    normalizeReviewCount(
      review.helpfulCount ?? 0
    );

  return (
    <article
      className={cn(
        "space-y-4 rounded-brand-lg",
        "border border-border bg-white",
        "p-4 shadow-brand-sm sm:p-5",
        className
      )}
    >
      {/* Customer Information */}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blush text-sm font-semibold text-burgundy">
            {avatarAvailable ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={review.customerAvatar}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
                onError={() =>
                  setFailedAvatar(
                    review.customerAvatar ??
                      null
                  )
                }
              />
            ) : (
              getCustomerInitials(
                review.customerName
              )
            )}
          </div>

          <div className="min-w-0">
            <p className="break-words text-sm font-semibold text-text-primary">
              {review.customerName}
            </p>

            {review.isVerifiedPurchase && (
              <span className="flex items-center gap-1 text-xs text-success">
                <BadgeCheck
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />

                Verified purchase
              </span>
            )}
          </div>
        </div>

        <time
          dateTime={review.createdAt}
          className="text-xs text-text-muted"
        >
          {formatDate(review.createdAt)}
        </time>
      </div>

      {/* Rating */}

      <StarRating
        rating={review.rating}
        size="md"
        showValue={false}
        showCount={false}
        showEmptyLabel={false}
      />

      {/* Product Name */}

      {showProductName &&
        review.productName && (
          <p className="text-xs text-text-muted">
            Reviewed:{" "}

            <span className="font-medium text-burgundy">
              {review.productName}
            </span>
          </p>
        )}

      {/* Review Content */}

      <div className="space-y-2">
        {review.title && (
          <h4 className="break-words font-serif text-base font-semibold text-burgundy">
            {review.title}
          </h4>
        )}

        <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-text-secondary">
          {review.comment}
        </p>
      </div>

      {/* Review Images */}

      {showImages &&
        Boolean(review.images?.length) && (
          <div className="flex flex-wrap gap-2">
            {review.images?.map(
              (imageUrl, index) => {
                const image = (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={imageUrl}
                    alt={`Customer review photo ${index + 1}`}
                    loading="lazy"
                    className="h-20 w-20 rounded-brand-md border border-border object-cover sm:h-24 sm:w-24"
                  />
                );

                return onImageClick ? (
                  <button
                    key={`${imageUrl}-${index}`}
                    type="button"
                    aria-label={`View review photo ${index + 1}`}
                    onClick={() =>
                      onImageClick(
                        imageUrl,
                        review
                      )
                    }
                    className="rounded-brand-md transition-opacity hover:opacity-80"
                  >
                    {image}
                  </button>
                ) : (
                  <div
                    key={`${imageUrl}-${index}`}
                  >
                    {image}
                  </div>
                );
              }
            )}
          </div>
        )}

      {/* Crumbelle Response */}

      {showAdminReply &&
        review.adminReply && (
          <div className="space-y-2 rounded-brand-md border-l-4 border-gold bg-surface-muted p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs font-semibold text-burgundy">
                <MessageCircle
                  className="h-4 w-4"
                  aria-hidden="true"
                />

                Response from Crumbelle
              </span>

              <time
                dateTime={
                  review.adminReply.createdAt
                }
                className="text-xs text-text-muted"
              >
                {formatDate(
                  review.adminReply.createdAt
                )}
              </time>
            </div>

            <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-text-secondary">
              {review.adminReply.message}
            </p>
          </div>
        )}

      {/* Helpful Action */}

      <div className="border-t border-border-light pt-3">
        {onHelpful ? (
          <button
            type="button"
            disabled={isHelpfulLoading}
            aria-pressed={isHelpful}
            aria-busy={isHelpfulLoading}
            onClick={() =>
              onHelpful(review)
            }
            className={cn(
              "inline-flex items-center gap-2",
              "rounded-brand-sm px-3 py-2",
              "text-xs font-medium",
              "transition-colors",
              "disabled:cursor-not-allowed",
              "disabled:opacity-60",

              isHelpful
                ? "bg-blush text-burgundy"
                : "text-text-muted hover:bg-surface-muted"
            )}
          >
            {isHelpfulLoading ? (
              <LoaderCircle
                className="h-4 w-4 animate-spin"
                aria-hidden="true"
              />
            ) : (
              <ThumbsUp
                className={cn(
                  "h-4 w-4",

                  isHelpful &&
                    "fill-burgundy"
                )}
                aria-hidden="true"
              />
            )}

            Helpful ({helpfulCount})
          </button>
        ) : (
          <span className="flex items-center gap-2 text-xs text-text-muted">
            <ThumbsUp
              className="h-4 w-4"
              aria-hidden="true"
            />

            Helpful ({helpfulCount})
          </span>
        )}
      </div>
    </article>
  );
}