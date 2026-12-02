"use client";

import {
  Heart,
  LoaderCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

/* =========================================
   Wishlist Button Types
========================================= */

export type WishlistButtonSize =
  | "sm"
  | "md"
  | "lg";

export type WishlistButtonVariant =
  | "default"
  | "outline"
  | "ghost"
  | "floating"
  | "soft";

export interface WishlistButtonProps {
  isWishlisted?: boolean;

  isLoading?: boolean;

  disabled?: boolean;

  productName?: string;

  size?: WishlistButtonSize;

  variant?: WishlistButtonVariant;

  showLabel?: boolean;

  fullWidth?: boolean;

  addLabel?: string;

  removeLabel?: string;

  onToggle: () => void;

  className?: string;
}

/* =========================================
   Size Configuration
========================================= */

const sizeClasses: Record<
  WishlistButtonSize,
  string
> = {
  sm: "h-9 min-w-9 text-xs",

  md: "h-11 min-w-11 text-sm",

  lg: "h-12 min-w-12 text-base",
};

const iconSizes: Record<
  WishlistButtonSize,
  string
> = {
  sm: "h-4 w-4",

  md: "h-5 w-5",

  lg: "h-6 w-6",
};

/* =========================================
   Variant Configuration
========================================= */

const variantClasses: Record<
  WishlistButtonVariant,
  string
> = {
  default:
    "rounded-brand-md border border-border bg-white hover:bg-blush",

  outline:
    "rounded-brand-md border border-burgundy bg-transparent hover:bg-blush",

  ghost:
    "rounded-brand-md border border-transparent bg-transparent hover:bg-blush",

  floating:
    "rounded-full border border-transparent bg-white shadow-brand-sm hover:bg-blush",

  soft:
    "rounded-brand-md border border-transparent bg-blush/50 hover:bg-blush",
};

/* =========================================
   Wishlist Button
========================================= */

export function WishlistButton({
  isWishlisted = false,

  isLoading = false,

  disabled = false,

  productName,

  size = "md",

  variant = "default",

  showLabel = false,

  fullWidth = false,

  addLabel = "Add to Wishlist",

  removeLabel = "Remove from Wishlist",

  onToggle,

  className,
}: WishlistButtonProps) {
  const actionLabel =
    isWishlisted
      ? removeLabel
      : addLabel;

  const accessibleLabel =
    productName
      ? isWishlisted
        ? `Remove ${productName} from wishlist`
        : `Add ${productName} to wishlist`
      : actionLabel;

  return (
    <button
      type="button"
      aria-label={accessibleLabel}
      aria-pressed={isWishlisted}
      aria-busy={isLoading}
      title={accessibleLabel}
      disabled={
        disabled ||
        isLoading
      }
      onClick={onToggle}
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        "gap-2 font-medium text-burgundy",
        "transition-colors duration-200",
        "disabled:cursor-not-allowed",
        "disabled:opacity-50",
        "motion-reduce:transition-none",

        sizeClasses[size],

        variantClasses[variant],

        showLabel
          ? "px-4"
          : "p-0",

        fullWidth && "w-full",

        isWishlisted &&
          variant !== "floating" &&
          "bg-blush",

        className
      )}
    >
      {isLoading ? (
        <LoaderCircle
          className={cn(
            iconSizes[size],

            "shrink-0 animate-spin",
            "motion-reduce:animate-none"
          )}
          aria-hidden="true"
        />
      ) : (
        <Heart
          className={cn(
            iconSizes[size],

            "shrink-0",

            isWishlisted &&
              "fill-burgundy"
          )}
          aria-hidden="true"
        />
      )}

      {showLabel && (
        <span>
          {isLoading
            ? "Updating..."
            : actionLabel}
        </span>
      )}
    </button>
  );
}