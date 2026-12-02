"use client";

import {
  ShoppingBag,
  ShoppingCart,
  Check,
  AlertCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";

import type {
  CakeAvailability,
} from "@/components/customer/cakes/types";

/* =========================================
   Add to Cart Button Types
========================================= */

export type AddToCartButtonSize =
  | "sm"
  | "md"
  | "lg";

export type AddToCartButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost";

export interface AddToCartButtonProps {
  availability?: CakeAvailability;

  stockQuantity?: number;

  quantity?: number;

  productName?: string;

  isLoading?: boolean;

  isAdded?: boolean;

  disabled?: boolean;

  size?: AddToCartButtonSize;

  variant?: AddToCartButtonVariant;

  icon?: "bag" | "cart";

  iconOnly?: boolean;

  showIcon?: boolean;

  fullWidth?: boolean;

  label?: string;

  loadingLabel?: string;

  successLabel?: string;

  outOfStockLabel?: string;

  unavailableLabel?: string;

  onAddToCart: () => void;

  className?: string;
}

/* =========================================
   Add to Cart Button
========================================= */

export function AddToCartButton({
  availability = "in-stock",

  stockQuantity,

  quantity = 1,

  productName,

  isLoading = false,

  isAdded = false,

  disabled = false,

  size = "md",

  variant = "primary",

  icon = "bag",

  iconOnly = false,

  showIcon = true,

  fullWidth = false,

  label = "Add to Cart",

  loadingLabel = "Adding...",

  successLabel = "Added to Cart",

  outOfStockLabel = "Out of Stock",

  unavailableLabel = "Unavailable",

  onAddToCart,

  className,
}: AddToCartButtonProps) {
  /* =========================================
     Availability
  ========================================= */

  const hasStockLimit =
    typeof stockQuantity === "number" &&
    Number.isFinite(stockQuantity);

  const isOutOfStock =
    availability === "out-of-stock" ||
    (
      hasStockLimit &&
      (stockQuantity ?? 0) <= 0
    );

  const isUnavailable =
    availability === "unavailable";

  const isInvalidQuantity =
    !Number.isSafeInteger(quantity) ||
    quantity < 1;

  const isInsufficientStock =
    hasStockLimit &&
    quantity > (stockQuantity ?? 0);

  const isDisabled =
    disabled ||
    isLoading ||
    isAdded ||
    isOutOfStock ||
    isUnavailable ||
    isInvalidQuantity ||
    isInsufficientStock;

  /* =========================================
     Button Label
  ========================================= */

  const buttonLabel =
    isUnavailable
      ? unavailableLabel
      : isOutOfStock
        ? outOfStockLabel
        : isInvalidQuantity
          ? "Invalid Quantity"
          : isInsufficientStock
            ? "Insufficient Stock"
            : isLoading
              ? loadingLabel
              : isAdded
                ? successLabel
                : label;

  /* =========================================
     Button Icon
  ========================================= */

  const CartIcon =
    icon === "cart"
      ? ShoppingCart
      : ShoppingBag;

  const ActionIcon =
    isUnavailable ||
    isOutOfStock ||
    isInsufficientStock ||
    isInvalidQuantity
      ? AlertCircle
      : isAdded
        ? Check
        : CartIcon;

  const accessibleLabel =
    productName
      ? `${buttonLabel}: ${productName}`
      : buttonLabel;

  /* =========================================
     Component
  ========================================= */

  return (
    <Button
      type="button"
      variant={variant}
      size={iconOnly ? "icon" : size}
      fullWidth={fullWidth}
      disabled={isDisabled}
      isLoading={isLoading}
      aria-label={accessibleLabel}
      aria-busy={isLoading}
      title={iconOnly ? buttonLabel : undefined}
      onClick={() => {
        if (!isDisabled) {
          onAddToCart();
        }
      }}
      className={cn(
        "gap-2",

        isAdded &&
          !isUnavailable &&
          !isOutOfStock &&
          !isInsufficientStock &&
          !isInvalidQuantity &&
          "border-success bg-success text-white disabled:opacity-100",

        iconOnly &&
          size === "sm" &&
          "h-9 w-9",

        iconOnly &&
          size === "lg" &&
          "h-12 w-12",

        className
      )}
    >
      {!isLoading &&
        (showIcon || iconOnly) && (
          <ActionIcon
            className={cn(
              "shrink-0",

              size === "lg"
                ? "h-5 w-5"
                : "h-4 w-4"
            )}
            aria-hidden="true"
          />
        )}

      {!iconOnly && (
        <span>
          {buttonLabel}
        </span>
      )}
    </Button>
  );
}