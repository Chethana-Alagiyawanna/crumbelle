"use client";

import { useState } from "react";

import Link from "next/link";

import {
  Gift,
  ArrowRight,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  PROMOTION_THEME_CLASSES,
} from "./promotion-utils";

import type {
  PromotionalBannerProps,
} from "./types";

export function PromotionalBanner({
  promotion,
  dismissible = false,
  onDismiss,
  className,
}: PromotionalBannerProps) {
  const [dismissedId, setDismissedId] =
    useState<string | null>(null);

  if (
    dismissedId === promotion.id ||
    promotion.isActive === false
  ) {
    return null;
  }

  const theme =
    promotion.theme ?? "burgundy";

  return (
    <aside
      aria-label="Special promotion"
      className={cn(
        "relative flex flex-wrap items-center justify-center gap-3 rounded-brand-md px-5 py-4",

        PROMOTION_THEME_CLASSES[theme],

        dismissible && "pr-12",

        className
      )}
    >
      <Gift
        aria-hidden="true"
        className="h-5 w-5 shrink-0"
      />

      <div className="text-center">
        <p className="text-sm font-semibold">
          {promotion.title}
        </p>

        {promotion.description && (
          <p className="mt-1 text-xs opacity-85">
            {promotion.description}
          </p>
        )}
      </div>

      {promotion.couponCode && (
        <span className="rounded-brand-sm border border-dashed border-current px-3 py-1 text-xs font-semibold tracking-wider">
          {promotion.couponCode}
        </span>
      )}

      {promotion.href && (
        <Link
          href={promotion.href}
          className="inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4"
        >
          {promotion.actionLabel ?? "Shop Now"}

          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}

      {dismissible && (
        <button
          type="button"
          aria-label="Dismiss promotion"
          onClick={() => {
            setDismissedId(promotion.id);
            onDismiss?.();
          }}
          className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-black/10"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </aside>
  );
}