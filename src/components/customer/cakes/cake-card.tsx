"use client";

import { useState } from "react";

import Link from "next/link";

import {
  CakeSlice,
  Eye,
  Scale,
  Users,
  AlertCircle,
} from "lucide-react";

import {
    StarRating,
  } from "@/components/customer/reviews/star-rating";

import { cn } from "@/lib/utils";

import {
  PriceDisplay,
} from "@/components/customer/shared/price-display";

import {
  DiscountBadge,
} from "@/components/customer/shared/discount-badge";

import {
    WishlistButton,
  } from "@/components/customer/wishlist/wishlist-button";
  
  import {
    AddToCartButton,
  } from "@/components/customer/cart/add-to-cart-button";

import type {
  CakeCardProps,
  CakeCardBadge,
  CakeAvailability,
} from "./types";

/* =========================================
   Product Badge Configuration
========================================= */

const badgeConfig: Record<
  CakeCardBadge,
  {
    label: string;
    className: string;
  }
> = {
  bestseller: {
    label: "Bestseller",
    className: "bg-gold text-burgundy-dark",
  },

  new: {
    label: "New Arrival",
    className: "bg-success text-white",
  },

  featured: {
    label: "Featured",
    className: "bg-burgundy text-white",
  },

  limited: {
    label: "Limited Edition",
    className: "bg-burgundy-dark text-white",
  },
};

/* =========================================
   Availability Configuration
========================================= */

const availabilityConfig: Record<
  CakeAvailability,
  {
    label: string;
    className: string;
  }
> = {
  "in-stock": {
    label: "Available",
    className: "text-success",
  },

  "low-stock": {
    label: "Limited stock",
    className: "text-warning",
  },

  "out-of-stock": {
    label: "Out of stock",
    className: "text-danger",
  },

  unavailable: {
    label: "Currently unavailable",
    className: "text-text-muted",
  },
};

/* =========================================
   Cake Product Card
========================================= */

export function CakeCard({
  cake,

  variant = "default",

  isWishlisted = false,

  isAddingToCart = false,

  isWishlistLoading = false,

  disabled = false,

  showCategory = true,

  showDescription = false,

  showRating = true,

  showBadge = true,

  showDiscount = true,

  showWishlist = true,

  showQuickView = false,

  showAddToCart = true,

  showAvailability = true,

  showDetails = true,

  onAddToCart,

  onToggleWishlist,

  onQuickView,

  className,
}: CakeCardProps) {
  /* =========================================
     Image State
  ========================================= */

  const [failedImageUrl, setFailedImageUrl] =
    useState<string | null>(null);

  const imageUnavailable =
    !cake.imageUrl ||
    failedImageUrl === cake.imageUrl;

  /* =========================================
     Product Configuration
  ========================================= */

  const productHref =
    `/shop/${encodeURIComponent(cake.slug)}`;

  const isCompact =
    variant === "compact";

  const isHorizontal =
    variant === "horizontal";

  const availability: CakeAvailability =
    cake.availability === "unavailable"
      ? "unavailable"
      : cake.availability === "out-of-stock" ||
          cake.stockQuantity === 0
        ? "out-of-stock"
        : cake.availability ?? "in-stock";

  const isUnavailable =
    availability === "out-of-stock" ||
    availability === "unavailable";

  const availabilityInfo =
    availabilityConfig[availability];

  const productBadge =
    cake.badge
      ? badgeConfig[cake.badge]
      : undefined;

  /* =========================================
     Component
  ========================================= */

  return (
    <article
      className={cn(
        "group relative flex h-full min-w-0",
        "overflow-hidden rounded-brand-lg",
        "border border-border bg-white",
        "shadow-brand-sm",
        "transition-shadow duration-300",
        "hover:shadow-brand-md",
        "motion-reduce:transition-none",

        isHorizontal
          ? "flex-col sm:flex-row"
          : "flex-col",

        disabled && "opacity-70",

        className
      )}
    >
      {/* =====================================
          Product Image
      ===================================== */}

      <div
        className={cn(
          "relative shrink-0 overflow-hidden",
          "bg-surface-muted",

          isHorizontal
            ? "aspect-[4/3] w-full sm:aspect-auto sm:w-2/5"
            : isCompact
              ? "aspect-square"
              : "aspect-[4/3]"
        )}
      >
        <Link
          href={productHref}
          aria-label={`View ${cake.name}`}
          className="block h-full w-full"
        >
          {imageUnavailable ? (
            <div className="flex h-full min-h-40 flex-col items-center justify-center gap-3 bg-blush/40 p-4 text-burgundy">
              <CakeSlice
                className="h-12 w-12"
                aria-hidden="true"
              />

              <span className="text-xs text-text-muted">
                Crumbelle
              </span>
            </div>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={cake.imageUrl}
              alt={cake.imageAlt || cake.name}
              loading="lazy"
              draggable={false}
              className={cn(
                "h-full w-full object-cover",
                "transition-transform duration-500",
                "group-hover:scale-105",
                "motion-reduce:transform-none",
                "motion-reduce:transition-none",

                isUnavailable && "opacity-60"
              )}
              onError={() =>
                setFailedImageUrl(
                  cake.imageUrl ?? null
                )
              }
            />
          )}
        </Link>

        {/* Product Badges */}

        {showBadge && (
          <div className="pointer-events-none absolute left-2 top-2 flex max-w-[75%] flex-col items-start gap-1.5 sm:left-3 sm:top-3">
            {isUnavailable ? (
              <span className="rounded-brand-sm bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-white sm:text-xs">
                {availabilityInfo.label}
              </span>
            ) : (
              <>
                {showDiscount && (
  <DiscountBadge
    price={cake.price}
    originalPrice={cake.originalPrice}
    size={isCompact ? "sm" : "md"}
  />
)}

                {cake.customBadge ? (
                  <span className="rounded-brand-sm bg-gold px-2.5 py-1 text-[10px] font-semibold text-burgundy-dark sm:text-xs">
                    {cake.customBadge}
                  </span>
                ) : (
                  productBadge && (
                    <span
                      className={cn(
                        "rounded-brand-sm px-2.5 py-1",
                        "text-[10px] font-semibold sm:text-xs",

                        productBadge.className
                      )}
                    >
                      {productBadge.label}
                    </span>
                  )
                )}
              </>
            )}
          </div>
        )}

        {/* Wishlist Button */}

{showWishlist &&
  onToggleWishlist && (
    <WishlistButton
      productName={cake.name}
      isWishlisted={isWishlisted}
      isLoading={isWishlistLoading}
      disabled={disabled}
      variant="floating"
      size="md"
      onToggle={() =>
        onToggleWishlist(cake)
      }
      className="absolute right-2 top-2 h-10 min-w-10 sm:right-3 sm:top-3"
    />
  )}

        {/* Quick View */}

        {showQuickView &&
          onQuickView && (
            <button
              type="button"
              disabled={disabled}
              onClick={() =>
                onQuickView(cake)
              }
              aria-label={`Quick view ${cake.name}`}
              className={cn(
                "absolute bottom-3 left-1/2",
                "-translate-x-1/2",
                "flex items-center justify-center gap-2",
                "whitespace-nowrap rounded-brand-md",
                "bg-white/95 px-4 py-2",
                "text-xs font-medium text-burgundy",
                "shadow-brand-sm",
                "transition-colors hover:bg-blush",
                "disabled:opacity-50"
              )}
            >
              <Eye
                className="h-4 w-4"
                aria-hidden="true"
              />

              Quick View
            </button>
          )}
      </div>

      {/* =====================================
          Product Content
      ===================================== */}

      <div
        className={cn(
          "flex min-w-0 flex-1 flex-col",

          isCompact
            ? "gap-2 p-3"
            : "gap-3 p-4 sm:p-5"
        )}
      >
        {/* Category */}

        {showCategory &&
          cake.category && (
            <p className="truncate text-[10px] font-medium uppercase tracking-wider text-text-muted sm:text-xs">
              {cake.category}
            </p>
          )}

        {/* Product Name */}

        <h3
          className={cn(
            "font-serif font-semibold text-burgundy",

            isCompact
              ? "text-base"
              : "text-lg sm:text-xl"
          )}
        >
          <Link
            href={productHref}
            title={cake.name}
            className="line-clamp-2 transition-colors hover:text-burgundy-light"
          >
            {cake.name}
          </Link>
        </h3>

        {/* Description */}

        {showDescription &&
          cake.description && (
            <p className="line-clamp-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
              {cake.description}
            </p>
          )}

        {/* Ratings */}

{showRating && (
  <StarRating
    rating={cake.rating ?? 0}
    reviewCount={cake.reviewCount ?? 0}
    size="sm"
    showValue
    showCount
  />
)}

        {/* Product Details */}

        {showDetails &&
          (
            cake.weight ||
            cake.servings ||
            cake.isCustomizable
          ) && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-text-muted">
              {cake.weight && (
                <span className="flex items-center gap-1.5">
                  <Scale
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />

                  {cake.weight}
                </span>
              )}

              {cake.servings && (
                <span className="flex items-center gap-1.5">
                  <Users
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />

                  {cake.servings} servings
                </span>
              )}

              {cake.isCustomizable && (
                <span className="rounded-full bg-blush px-2 py-0.5 text-burgundy">
                  Customizable
                </span>
              )}
            </div>
          )}

        {/* Price and Actions */}

        <PriceDisplay
  price={cake.price}
  originalPrice={cake.originalPrice}
  size={isCompact ? "md" : "lg"}
  showOriginalPrice={showDiscount}
  showSavings={showDiscount}
  showSavingsPercentage={false}
/>

          {/* Availability */}

          {showAvailability && (
            <div
              className={cn(
                "flex items-center gap-1.5",
                "text-xs font-medium",

                availabilityInfo.className
              )}
            >
              {isUnavailable ? (
                <AlertCircle
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
              ) : (
                <span
                  className="h-2 w-2 rounded-full bg-current"
                  aria-hidden="true"
                />
              )}

              {availabilityInfo.label}
            </div>
          )}

          {/* Add to Cart */}

{showAddToCart &&
  onAddToCart && (
    <AddToCartButton
      productName={cake.name}
      availability={availability}
      stockQuantity={cake.stockQuantity}
      isLoading={isAddingToCart}
      disabled={disabled}
      size={
        isCompact
          ? "sm"
          : "md"
      }
      fullWidth
      onAddToCart={() =>
        onAddToCart(cake)
      }
    />
  )}
        </div>
    </article>
  );
}