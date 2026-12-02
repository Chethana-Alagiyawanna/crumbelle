"use client";

import {
  ArrowRight,
  LockKeyhole,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Button,
} from "@/components/ui/button";

import {
  Skeleton,
} from "@/components/ui/skeleton";

import {
  isCartItemPurchasable,
} from "@/components/customer/cart/cart-utils";

import {
  CouponInput,
} from "./coupon-input";

import {
  OrderTotals,
} from "./order-totals";

import {
  CheckoutItemList,
} from "./checkout-item-list";

import {
  calculateOrderSummary,
} from "./order-summary-utils";

import type {
  OrderSummaryProps,
} from "./types";

export function OrderSummary({
  items,

  variant = "cart",

  title = "Order Summary",

  charges = {},

  fulfilmentMethod = "delivery",

  deliveryPending = false,

  appliedCoupon = null,

  couponCode = "",

  couponError = null,

  isApplyingCoupon = false,

  isRemovingCoupon = false,

  isLoading = false,

  isSubmitting = false,

  disabled = false,

  showItems,

  showCoupon = true,

  showAction = true,

  showSecurityNote = true,

  actionLabel,

  onCouponChange,

  onApplyCoupon,

  onRemoveCoupon,

  onProceed,

  className,
}: OrderSummaryProps) {
  /* =========================================
     Configuration
  ========================================= */

  const isCheckout =
    variant === "checkout";

  const isCompact =
    variant === "compact";

  const shouldShowItems =
    showItems ?? isCheckout;

  const shouldShowCoupon =
    showCoupon &&
    Boolean(onCouponChange) &&
    Boolean(onApplyCoupon);

  const buttonLabel =
    actionLabel ??
    (
      isCheckout
        ? "Place Order"
        : "Proceed to Checkout"
    );

  const isDeliveryPending =
    fulfilmentMethod === "delivery" &&
    deliveryPending;

  /* =========================================
     Order Calculations
  ========================================= */

  const totals =
    calculateOrderSummary(
      items,
      {
        ...charges,

        deliveryFee:
          fulfilmentMethod === "pickup"
            ? 0
            : charges.deliveryFee,

        couponDiscount:
          appliedCoupon?.discountAmount ??
          charges.couponDiscount,
      }
    );

  const hasInvalidItems =
    items.some(
      (item) =>
        !isCartItemPurchasable(item)
    );

  const canProceed =
    items.length > 0 &&
    !hasInvalidItems &&
    !disabled &&
    !isLoading &&
    !isSubmitting &&
    !isApplyingCoupon &&
    !isRemovingCoupon &&
    !(isCheckout && isDeliveryPending);

  /* =========================================
     Loading State
  ========================================= */

  if (isLoading) {
    return (
      <section
        aria-busy="true"
        aria-label="Loading order summary"
        className={cn(
          "space-y-5 rounded-brand-lg border border-border bg-white p-5",

          className
        )}
      >
        <Skeleton
          variant="text"
          className="h-7 w-40"
        />

        {Array.from(
          { length: 5 },
          (_, index) => (
            <div
              key={index}
              className="flex justify-between gap-4"
            >
              <Skeleton
                variant="text"
                className="h-4 w-28"
              />

              <Skeleton
                variant="text"
                className="h-4 w-20"
              />
            </div>
          )
        )}

        <div className="border-t border-border pt-4">
          <Skeleton
            variant="rounded"
            className="h-12 w-full"
          />
        </div>
      </section>
    );
  }

  /* =========================================
     Main Summary
  ========================================= */

  return (
    <section
      aria-label={title}
      className={cn(
        "min-w-0 rounded-brand-lg border border-border",
        "bg-white shadow-brand-sm",

        isCompact
          ? "space-y-4 p-4"
          : "space-y-5 p-5 sm:p-6",

        className
      )}
    >
      {/* Header */}

      <header>
        <h2
          className={cn(
            "font-serif font-semibold text-burgundy",

            isCompact
              ? "text-lg"
              : "text-xl"
          )}
        >
          {title}
        </h2>

        <p className="mt-1 text-xs text-text-muted">
          {totals.totalQuantity}{" "}
          {totals.totalQuantity === 1
            ? "item"
            : "items"}{" "}
          in your order
        </p>
      </header>

      {/* Order Items */}

      {shouldShowItems && (
        <div className="border-b border-border-light pb-5">
          <CheckoutItemList
            items={items}
            collapsible
            defaultExpanded
            showImages={!isCompact}
          />
        </div>
      )}

      {/* Promotional Code */}

      {shouldShowCoupon &&
        onCouponChange &&
        onApplyCoupon && (
          <div className="border-b border-border-light pb-5">
            <CouponInput
              value={couponCode}
              appliedCoupon={appliedCoupon}
              error={couponError}
              isApplying={isApplyingCoupon}
              isRemoving={isRemovingCoupon}
              disabled={
                disabled ||
                isSubmitting ||
                items.length === 0
              }
              onChange={onCouponChange}
              onApply={onApplyCoupon}
              onRemove={onRemoveCoupon}
            />
          </div>
        )}

      {/* Pricing Summary */}

      <OrderTotals
        totals={totals}
        deliveryPending={isDeliveryPending}
        showProductSavings={!isCompact}
        showTotalSavings
      />

      {/* Invalid Items Warning */}

      {hasInvalidItems && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-brand-md bg-warning-light p-3 text-xs text-warning"
        >
          <AlertCircle
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          />

          Some items are unavailable or
          have invalid quantities.
          Please update your cart.
        </div>
      )}

      {/* Empty Order Warning */}

      {items.length === 0 && (
        <p className="rounded-brand-md bg-surface-muted p-3 text-center text-xs text-text-muted">
          Add products to your order
          before continuing.
        </p>
      )}

      {/* Checkout Action */}

      {showAction && onProceed && (
        <Button
          type="button"
          fullWidth
          size="lg"
          isLoading={isSubmitting}
          disabled={!canProceed}
          onClick={() => {
            if (canProceed) {
              onProceed();
            }
          }}
          className="gap-2"
        >
          {isCheckout &&
            !isSubmitting && (
              <LockKeyhole
                className="h-4 w-4"
                aria-hidden="true"
              />
            )}

          {isSubmitting
            ? "Processing..."
            : buttonLabel}

          {!isCheckout &&
            !isSubmitting && (
              <ArrowRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            )}
        </Button>
      )}

      {/* Security Note */}

      {showSecurityNote && (
        <div className="flex items-center justify-center gap-2 text-xs text-text-muted">
          <ShieldCheck
            className="h-4 w-4 text-success"
            aria-hidden="true"
          />

          {isCheckout
            ? "Review your details before placing your order."
            : "Continue to checkout to complete your order."}
        </div>
      )}
    </section>
  );
}