import { Tag } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  getPriceDetails,
  isValidPrice,
} from "./price-utils";

/* =========================================
   Discount Badge Types
========================================= */

export type DiscountBadgeVariant =
  | "primary"
  | "gold"
  | "success"
  | "outline"
  | "soft";

export type DiscountBadgeSize =
  | "sm"
  | "md"
  | "lg";

export interface DiscountBadgeProps {
  price: number;

  originalPrice?: number | null;

  variant?: DiscountBadgeVariant;

  size?: DiscountBadgeSize;

  label?: string;

  showIcon?: boolean;

  className?: string;
}

/* =========================================
   Variant Configuration
========================================= */

const variantClasses: Record<
  DiscountBadgeVariant,
  string
> = {
  primary:
    "bg-burgundy text-white",

  gold:
    "bg-gold text-burgundy-dark",

  success:
    "bg-success text-white",

  outline:
    "border border-burgundy text-burgundy",

  soft:
    "bg-blush text-burgundy",
};

/* =========================================
   Size Configuration
========================================= */

const sizeClasses: Record<
  DiscountBadgeSize,
  string
> = {
  sm: "gap-1 px-2 py-0.5 text-[10px]",

  md: "gap-1.5 px-2.5 py-1 text-xs",

  lg: "gap-2 px-3 py-1.5 text-sm",
};

/* =========================================
   Discount Badge
========================================= */

export function DiscountBadge({
  price,

  originalPrice,

  variant = "primary",

  size = "md",

  label,

  showIcon = false,

  className,
}: DiscountBadgeProps) {
  if (!isValidPrice(price)) {
    return null;
  }

  const {
    hasDiscount,
    discountPercentage,
  } = getPriceDetails(
    price,
    originalPrice
  );

  if (!hasDiscount) {
    return null;
  }

  const badgeLabel =
    label ??
    (
      discountPercentage > 0
        ? `${discountPercentage}% OFF`
        : "SALE"
    );

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center",
        "whitespace-nowrap",
        "rounded-brand-sm font-semibold",

        variantClasses[variant],

        sizeClasses[size],

        className
      )}
    >
      {showIcon && (
        <Tag
          className={cn(
            size === "sm"
              ? "h-3 w-3"
              : size === "lg"
                ? "h-4 w-4"
                : "h-3.5 w-3.5"
          )}
          aria-hidden="true"
        />
      )}

      {badgeLabel}
    </span>
  );
}