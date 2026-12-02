"use client";

import Link from "next/link";

import {
  Trash2,
  LoaderCircle,
} from "lucide-react";

import {
  cn,
  formatCurrency,
} from "@/lib/utils";

import {
  QuantitySelector,
} from "@/components/customer/shared/quantity-selector";

import {
  ProductGalleryImage,
} from "@/components/customer/cakes/gallery/product-gallery-image";

import {
  calculateCartItemTotal,
  isCartItemAvailable,
  isCartItemQuantityValid,
} from "./cart-utils";

import type {
  MiniCartItemProps,
} from "./types";

export function MiniCartItem({
  item,

  isUpdating = false,

  isRemoving = false,

  disabled = false,

  onQuantityChange,

  onRemove,

  onNavigate,

  className,
}: MiniCartItemProps) {
  const isAvailable =
    isCartItemAvailable(item);

  const isQuantityValid =
    isCartItemQuantityValid(item);

  const isDisabled =
    disabled ||
    isUpdating ||
    isRemoving;

  return (
    <article
      aria-busy={
        isUpdating || isRemoving
      }
      className={cn(
        "flex items-start gap-3 border-b border-border-light py-4",

        isRemoving && "opacity-50",

        className
      )}
    >
      {/* Product Image */}

      <Link
        href={`/shop/${encodeURIComponent(item.slug)}`}
        onClick={onNavigate}
        className="h-20 w-20 shrink-0 overflow-hidden rounded-brand-md"
      >
        <ProductGalleryImage
          src={item.imageUrl}
          alt={
            item.imageAlt ??
            item.name
          }
        />
      </Link>

      {/* Product Information */}

      <div className="min-w-0 flex-1 space-y-2">
        <Link
          href={`/shop/${encodeURIComponent(item.slug)}`}
          onClick={onNavigate}
          className="block break-words text-sm font-semibold text-burgundy hover:underline"
        >
          {item.name}
        </Link>

        {item.weight && (
          <p className="text-xs text-text-muted">
            {item.weight}
          </p>
        )}

        <p className="text-xs text-text-secondary">
          {formatCurrency(item.price)}
          {" each"}
        </p>

        {!isAvailable && (
          <p className="text-xs text-danger">
            Currently unavailable
          </p>
        )}

        {isAvailable &&
          !isQuantityValid && (
            <p className="text-xs text-warning">
              Adjust quantity
            </p>
          )}

        <QuantitySelector
          value={item.quantity}
          min={item.minQuantity ?? 1}
          max={item.maxQuantity ?? 99}
          stockQuantity={item.stockQuantity}
          size="sm"
          showLabel={false}
          allowManualInput={false}
          disabled={
            isDisabled || !isAvailable
          }
          isLoading={isUpdating}
          onChange={(quantity) =>
            onQuantityChange(
              item.id,
              quantity
            )
          }
        />

        <p className="text-sm font-semibold text-burgundy">
          {formatCurrency(
            calculateCartItemTotal(item)
          )}
        </p>
      </div>

      {/* Remove Item */}

      <button
        type="button"
        disabled={isDisabled}
        aria-label={`Remove ${item.name}`}
        onClick={() =>
          onRemove(item.id)
        }
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-brand-sm text-text-muted hover:bg-danger-light hover:text-danger disabled:opacity-40"
      >
        {isRemoving ? (
          <LoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <Trash2 className="h-4 w-4" />
        )}
      </button>
    </article>
  );
}