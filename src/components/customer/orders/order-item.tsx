"use client";

import { useState } from "react";

import Link from "next/link";

import { CakeSlice } from "lucide-react";

import {
  cn,
  formatCurrency,
} from "@/lib/utils";

import {
  calculateOrderItemTotal,
} from "./order-utils";

import type {
  OrderItemProps,
} from "./types";

export function OrderItem({
  item,
  showImage = true,
  showCustomization = true,
  className,
}: OrderItemProps) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const hasImage =
    Boolean(item.imageUrl) &&
    failedImage !== item.imageUrl;

  return (
    <article
      className={cn(
        "flex items-start gap-3 py-3 sm:gap-4",
        className
      )}
    >
      {showImage && (
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-brand-md bg-surface-muted sm:h-20 sm:w-20">
          {hasImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={item.imageUrl}
              alt={item.name}
              onError={() =>
                setFailedImage(
                  item.imageUrl ?? null
                )
              }
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <CakeSlice className="h-7 w-7 text-gold-dark" />
          )}
        </div>
      )}

      <div className="min-w-0 flex-1">
        {item.slug ? (
          <Link
            href={`/shop/${encodeURIComponent(item.slug)}`}
            className="break-words text-sm font-semibold text-burgundy hover:underline"
          >
            {item.name}
          </Link>
        ) : (
          <p className="break-words text-sm font-semibold text-burgundy">
            {item.name}
          </p>
        )}

        <p className="mt-1 text-xs text-text-muted">
          {item.weight &&
            `${item.weight} · `}

          Quantity: {item.quantity}
        </p>

        {showCustomization &&
          item.customization && (
            <p className="mt-1 break-words text-xs text-text-secondary">
              {item.customization}
            </p>
          )}

        <p className="mt-2 text-xs text-text-muted">
          {formatCurrency(item.unitPrice)}
          {" / item"}
        </p>
      </div>

      <p className="shrink-0 text-right text-sm font-semibold text-burgundy">
        {formatCurrency(
          calculateOrderItemTotal(item)
        )}
      </p>
    </article>
  );
}