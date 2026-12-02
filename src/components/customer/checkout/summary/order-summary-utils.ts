import type {
    CartItemData,
  } from "@/components/customer/cart/types";
  
  import {
    calculateCartTotals,
    roundCartCurrency,
    normalizeCartPrice,
  } from "@/components/customer/cart/cart-utils";
  
  import type {
    OrderSummaryCharges,
    OrderSummaryTotals,
  } from "./types";
  
  /* =========================================
     Normalize Amount
  ========================================= */
  
  function normalizeAmount(
    amount?: number
  ): number {
    return roundCartCurrency(
      normalizeCartPrice(amount ?? 0)
    );
  }
  
  /* =========================================
     Normalize Coupon Code
  ========================================= */
  
  export function normalizeCouponCode(
    code: string
  ): string {
    return code.trim().toUpperCase();
  }
  
  /* =========================================
     Validate Coupon Code Format
  ========================================= */
  
  export function isValidCouponCode(
    code: string
  ): boolean {
    const normalizedCode =
      normalizeCouponCode(code);
  
    return /^[A-Z0-9_-]{2,40}$/.test(
      normalizedCode
    );
  }
  
  /* =========================================
     Calculate Order Summary
  ========================================= */
  
  export function calculateOrderSummary(
    items: CartItemData[],
  
    charges: OrderSummaryCharges = {}
  ): OrderSummaryTotals {
    const cartTotals =
      calculateCartTotals(items);
  
    const subtotal =
      cartTotals.subtotal;
  
    const productSavings =
      cartTotals.savings;
  
    /* Coupon Discount */
  
    const couponDiscount =
      Math.min(
        subtotal,
  
        normalizeAmount(
          charges.couponDiscount
        )
      );
  
    /* Additional Discount */
  
    const remainingSubtotal =
      Math.max(
        0,
        subtotal - couponDiscount
      );
  
    const additionalDiscount =
      Math.min(
        remainingSubtotal,
  
        normalizeAmount(
          charges.additionalDiscount
        )
      );
  
    const totalDiscount =
      roundCartCurrency(
        couponDiscount +
          additionalDiscount
      );
  
    /* Additional Charges */
  
    const deliveryFee =
      normalizeAmount(
        charges.deliveryFee
      );
  
    const taxAmount =
      normalizeAmount(
        charges.taxAmount
      );
  
    const additionalFee =
      normalizeAmount(
        charges.additionalFee
      );
  
    /* Total Savings */
  
    const totalSavings =
      roundCartCurrency(
        productSavings +
          totalDiscount
      );
  
    /* Final Total */
  
    const total =
      roundCartCurrency(
        Math.max(
          0,
  
          subtotal -
            totalDiscount +
            deliveryFee +
            taxAmount +
            additionalFee
        )
      );
  
    return {
      itemCount:
        cartTotals.itemCount,
  
      totalQuantity:
        cartTotals.totalQuantity,
  
      originalSubtotal:
        cartTotals.originalSubtotal,
  
      subtotal,
  
      productSavings,
  
      couponDiscount,
  
      additionalDiscount,
  
      totalDiscount,
  
      deliveryFee,
  
      taxAmount,
  
      additionalFee,
  
      totalSavings,
  
      total,
    };
  }