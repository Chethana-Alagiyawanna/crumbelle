"use client";

import Link from "next/link";

import {
  Trash2,
  Heart,
  AlertCircle,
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
  calculateCartItemSavings,
  isCartItemAvailable,
  isCartItemQuantityValid,
} from "./cart-utils";

import type {
  CartItemProps,
} from "./types";

export function CartItem({
  item,

  isSelected = false,

  isUpdating = false,

  isRemoving = false,

  disabled = false,

  showSelection = true,

  showMoveToWishlist = true,

  onQuantityChange,

  onRemove,

  onSelect,

  onMoveToWishlist,

  className,
}: CartItemProps) {
  const isAvailable =
    isCartItemAvailable(item);

  const isQuantityValid =
    isCartItemQuantityValid(item);

  const itemTotal =
    calculateCartItemTotal(item);

  const savings =
    calculateCartItemSavings(item);

  const isBusy =
    isUpdating || isRemoving;

  const isDisabled =
    disabled || isBusy;

  const productHref =
    `/shop/${encodeURIComponent(item.slug)}`;

  return (
    <article
      aria-busy={isBusy}
      className={cn(
        "rounded-brand-lg border border-border",
        "bg-white p-4 shadow-brand-sm sm:p-5",

        isRemoving && "opacity-60",

        className
      )}
    >
      <div className="flex items-start gap-3 sm:gap-4">

        {/* Selection */}

        {showSelection && onSelect && (
          <input
            type="checkbox"
            checked={isSelected}
            disabled={isDisabled}
            aria-label={`Select ${item.name}`}
            onChange={(event) =>
              onSelect(
                item.id,
                event.target.checked
              )
            }
            className="mt-2 h-4 w-4 shrink-0 accent-burgundy"
          />
        )}

        {/* Product Image */}

        <Link
          href={productHref}
          className="h-20 w-20 shrink-0 overflow-hidden rounded-brand-md sm:h-28 sm:w-28"
        >
          <ProductGalleryImage
            src={item.imageUrl}
            alt={
              item.imageAlt ??
              item.name
            }
          />
        </Link>

        {/* Product Details */}

        <div className="min-w-0 flex-1 space-y-2">

          {item.category && (
            <p className="text-xs text-text-muted">
              {item.category}
            </p>
          )}

          <Link
            href={productHref}
            className="block break-words font-serif text-base font-semibold text-burgundy hover:underline sm:text-lg"
          >
            {item.name}
          </Link>

          {item.isCustomCake && (
            <span className="inline-flex rounded-full bg-blush px-2 py-1 text-xs font-medium text-burgundy">
              Custom Cake
            </span>
          )}

          {(item.weight || item.servings) && (
            <p className="text-xs text-text-muted">
              {[
                item.weight,
                item.servings,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}

          {item.options?.map(
            (option, index) => (
              <p
                key={`${option.label}-${index}`}
                className="text-xs text-text-secondary"
              >
                {option.label}:{" "}
                <span className="font-medium">
                  {option.value}
                </span>
              </p>
            )
          )}

          {item.customization && (
            <p className="break-words rounded-brand-sm bg-surface-muted p-2 text-xs text-text-secondary">
              {item.customization}
            </p>
          )}

          {/* Unit Price */}

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-burgundy">
              {formatCurrency(item.price)}
            </span>

            {savings > 0 &&
              item.originalPrice !== undefined && (
                <span className="text-xs text-text-muted line-through">
                  {formatCurrency(
                    item.originalPrice
                  )}
                </span>
              )}
          </div>
        </div>

        {/* Remove Button */}

        <button
          type="button"
          disabled={isDisabled}
          aria-label={`Remove ${item.name} from cart`}
          onClick={() =>
            onRemove(item.id)
          }
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-brand-sm text-danger hover:bg-danger-light disabled:opacity-50"
        >
          {isRemoving ? (
            <LoaderCircle
              className="h-4 w-4 animate-spin"
            />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Availability Warning */}

      {(!isAvailable ||
        !isQuantityValid) && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded-brand-sm bg-warning-light p-3 text-xs text-warning"
        >
          <AlertCircle
            className="h-4 w-4 shrink-0"
          />

          {!isAvailable
            ? "This product is currently unavailable."
            : "Please adjust the quantity to the available limits."}
        </div>
      )}

      {/* Quantity and Total */}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border-light pt-4">
        <QuantitySelector
          value={item.quantity}
          min={item.minQuantity ?? 1}
          max={item.maxQuantity ?? 99}
          stockQuantity={item.stockQuantity}
          size="sm"
          showLabel={false}
          showStock
          allowManualInput={false}
          isLoading={isUpdating}
          disabled={
            isDisabled || !isAvailable
          }
          onChange={(quantity) =>
            onQuantityChange(
              item.id,
              quantity
            )
          }
        />

        <div className="text-right">
          <p className="text-xs text-text-muted">
            Item total
          </p>

          <p className="text-base font-semibold text-burgundy sm:text-lg">
            {formatCurrency(itemTotal)}
          </p>

          {savings > 0 && (
            <p className="text-xs font-medium text-success">
              Save {formatCurrency(savings)}
            </p>
          )}
        </div>
      </div>

      {/* Move to Wishlist */}

      {showMoveToWishlist &&
        onMoveToWishlist && (
          <button
            type="button"
            disabled={isDisabled}
            onClick={() =>
              onMoveToWishlist(item)
            }
            className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-burgundy hover:underline disabled:opacity-50"
          >
            <Heart className="h-3.5 w-3.5" />

            Move to Wishlist
          </button>
        )}
    </article>
  );
}