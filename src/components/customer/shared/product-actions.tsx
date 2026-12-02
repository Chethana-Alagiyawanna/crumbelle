"use client";

import { cn } from "@/lib/utils";

import {
  QuantitySelector,
} from "./quantity-selector";

import {
  AddToCartButton,
} from "@/components/customer/cart/add-to-cart-button";

import {
  WishlistButton,
} from "@/components/customer/wishlist/wishlist-button";

import type {
  CakeAvailability,
} from "@/components/customer/cakes/types";

/* =========================================
   Product Action Types
========================================= */

export type ProductActionsLayout =
  | "horizontal"
  | "stacked";

export interface ProductActionsProps {
  productName?: string;

  quantity?: number;

  minQuantity?: number;

  maxQuantity?: number;

  stockQuantity?: number;

  availability?: CakeAvailability;

  isWishlisted?: boolean;

  isAddingToCart?: boolean;

  isWishlistLoading?: boolean;

  isAddedToCart?: boolean;

  disabled?: boolean;

  showQuantity?: boolean;

  showWishlist?: boolean;

  showStock?: boolean;

  showWishlistLabel?: boolean;

  layout?: ProductActionsLayout;

  onQuantityChange?: (
    quantity: number
  ) => void;

  onAddToCart: (
    quantity: number
  ) => void;

  onToggleWishlist?: () => void;

  className?: string;
}

/* =========================================
   Product Actions
========================================= */

export function ProductActions({
  productName,

  quantity = 1,

  minQuantity = 1,

  maxQuantity = 99,

  stockQuantity,

  availability = "in-stock",

  isWishlisted = false,

  isAddingToCart = false,

  isWishlistLoading = false,

  isAddedToCart = false,

  disabled = false,

  showQuantity = true,

  showWishlist = true,

  showStock = true,

  showWishlistLabel = false,

  layout = "stacked",

  onQuantityChange,

  onAddToCart,

  onToggleWishlist,

  className,
}: ProductActionsProps) {
  const isUnavailable =
    availability === "unavailable" ||
    availability === "out-of-stock" ||
    stockQuantity === 0;

  const isQuantityInvalid =
    !Number.isSafeInteger(quantity) ||
    quantity < minQuantity ||
    quantity > maxQuantity;

  const canShowQuantity =
    showQuantity &&
    Boolean(onQuantityChange);

  const canShowWishlist =
    showWishlist &&
    Boolean(onToggleWishlist);

  return (
    <div
      className={cn(
        "flex min-w-0 gap-4",

        layout === "horizontal"
          ? "flex-col sm:flex-row sm:items-end"
          : "flex-col",

        className
      )}
    >
      {/* Quantity Selector */}

      {canShowQuantity && (
        <QuantitySelector
          value={quantity}
          min={minQuantity}
          max={maxQuantity}
          stockQuantity={stockQuantity}
          size="lg"
          showStock={showStock}
          disabled={
            disabled ||
            isUnavailable ||
            isAddingToCart
          }
          onChange={onQuantityChange}
        />
      )}

      {/* Shopping Actions */}

      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
        <AddToCartButton
          productName={productName}
          quantity={quantity}
          stockQuantity={stockQuantity}
          availability={availability}
          isLoading={isAddingToCart}
          isAdded={isAddedToCart}
          disabled={
            disabled ||
            isQuantityInvalid
          }
          size="lg"
          onAddToCart={() =>
            onAddToCart(quantity)
          }
          className="min-w-0 flex-1"
        />

        {canShowWishlist &&
          onToggleWishlist && (
            <WishlistButton
              productName={productName}
              isWishlisted={isWishlisted}
              isLoading={isWishlistLoading}
              disabled={disabled}
              variant="outline"
              size="lg"
              showLabel={showWishlistLabel}
              onToggle={onToggleWishlist}
            />
          )}
      </div>
    </div>
  );
}