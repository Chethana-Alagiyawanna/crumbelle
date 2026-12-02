"use client";

import { useState } from "react";

import Link from "next/link";

import {
  Gift,
  ArrowRight,
  Copy,
  Check,
  CalendarDays,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  PROMOTION_THEME_CLASSES,
  formatPromotionExpiry,
} from "./promotion-utils";

import type {
  PromotionCardProps,
} from "./types";

export function PromotionCard({
  promotion,
  variant = "default",
  showCoupon = true,
  showExpiry = true,
  className,
}: PromotionCardProps) {
  const [copiedCode, setCopiedCode] =
    useState<string | null>(null);

  const [copyError, setCopyError] =
    useState(false);

  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const theme =
    promotion.theme ?? "blush";

  const isHorizontal =
    variant === "horizontal";

  const hasImage =
    Boolean(promotion.imageUrl) &&
    failedImage !== promotion.imageUrl;

  const isCopied =
    Boolean(promotion.couponCode) &&
    copiedCode === promotion.couponCode;

  const expiry = promotion.endsAt
    ? formatPromotionExpiry(
        promotion.endsAt
      )
    : "";

  async function copyCoupon() {
    if (!promotion.couponCode) {
      return;
    }

    setCopyError(false);

    try {
      await navigator.clipboard.writeText(
        promotion.couponCode
      );

      setCopiedCode(
        promotion.couponCode
      );
    } catch {
      setCopyError(true);
    }
  }

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-brand-lg",

        PROMOTION_THEME_CLASSES[theme],

        isHorizontal &&
          "sm:grid sm:grid-cols-2",

        className
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-black/5",

          isHorizontal
            ? "min-h-[200px]"
            : "aspect-video"
        )}
      >
        {hasImage ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={promotion.imageUrl}
            alt={promotion.imageAlt ?? promotion.title}
            onError={() =>
              setFailedImage(
                promotion.imageUrl ?? null
              )
            }
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <Gift className="h-12 w-12 opacity-40" />
        )}

        {promotion.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-burgundy px-3 py-1 text-xs font-medium text-white">
            {promotion.badge}
          </span>
        )}
      </div>

      <div className="flex flex-col justify-center gap-3 p-5 sm:p-6">
        {promotion.subtitle && (
          <p className="text-[10px] font-semibold tracking-widest uppercase opacity-80">
            {promotion.subtitle}
          </p>
        )}

        <h3 className="font-serif text-2xl font-semibold text-current">
          {promotion.title}
        </h3>

        {promotion.description && (
          <p className="text-sm leading-relaxed opacity-85">
            {promotion.description}
          </p>
        )}

        {showCoupon &&
          promotion.couponCode && (
            <div>
              <button
                type="button"
                onClick={copyCoupon}
                aria-label={`Copy coupon ${promotion.couponCode}`}
                className="flex items-center gap-3 rounded-brand-md border border-dashed border-current px-4 py-2 text-sm font-semibold"
              >
                {promotion.couponCode}

                {isCopied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>

              <p
                aria-live="polite"
                className="mt-1 text-xs"
              >
                {copyError
                  ? "Copy unavailable. Enter the code manually."
                  : isCopied
                    ? "Coupon copied."
                    : ""}
              </p>
            </div>
          )}

        {showExpiry && expiry && (
          <p className="flex items-center gap-2 text-xs opacity-80">
            <CalendarDays className="h-4 w-4" />

            Offer ends {expiry}
          </p>
        )}

        {promotion.href && (
          <Link
            href={promotion.href}
            className="mt-2 inline-flex items-center gap-2 self-start text-sm font-semibold underline-offset-4 hover:underline"
          >
            {promotion.actionLabel ?? "Explore Collection"}

            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  );
}