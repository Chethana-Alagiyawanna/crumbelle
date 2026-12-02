import type {
    CartItemData,
  } from "./types";
  
  import {
    getQuantityLimits,
  } from "@/components/customer/shared/quantity-utils";
  
  /* =========================================
     Normalize Cart Price
  ========================================= */
  
  export function normalizeCartPrice(
    price: number
  ): number {
    return Number.isFinite(price)
      ? Math.max(0, price)
      : 0;
  }
  
  /* =========================================
     Normalize Cart Quantity
  ========================================= */
  
  export function normalizeCartQuantity(
    quantity: number
  ): number {
    return Number.isSafeInteger(quantity)
      ? Math.max(0, quantity)
      : 0;
  }
  
  /* =========================================
     Round Currency
  ========================================= */
  
  export function roundCartCurrency(
    amount: number
  ): number {
    return Math.round(
      (amount + Number.EPSILON) * 100
    ) / 100;
  }
  
  /* =========================================
     Cart Item Total
  ========================================= */
  
  export function calculateCartItemTotal(
    item: CartItemData
  ): number {
    return roundCartCurrency(
      normalizeCartPrice(item.price) *
        normalizeCartQuantity(item.quantity)
    );
  }
  
  /* =========================================
     Cart Item Savings
  ========================================= */
  
  export function calculateCartItemSavings(
    item: CartItemData
  ): number {
    const price =
      normalizeCartPrice(item.price);
  
    const originalPrice =
      normalizeCartPrice(
        item.originalPrice ?? price
      );
  
    return roundCartCurrency(
      Math.max(0, originalPrice - price) *
        normalizeCartQuantity(item.quantity)
    );
  }
  
  /* =========================================
     Validate Cart Availability
  ========================================= */
  
  export function isCartItemAvailable(
    item: CartItemData
  ): boolean {
    if (
      item.availability === "out-of-stock" ||
      item.availability === "unavailable"
    ) {
      return false;
    }
  
    return getQuantityLimits(
      item.minQuantity ?? 1,
      item.maxQuantity ?? 99,
      item.stockQuantity
    ).isAvailable;
  }
  
  /* =========================================
     Validate Cart Quantity
  ========================================= */
  
  export function isCartItemQuantityValid(
    item: CartItemData
  ): boolean {
    const limits = getQuantityLimits(
      item.minQuantity ?? 1,
      item.maxQuantity ?? 99,
      item.stockQuantity
    );
  
    return (
      limits.isAvailable &&
      Number.isSafeInteger(item.quantity) &&
      item.quantity >= limits.min &&
      item.quantity <= limits.max
    );
  }
  
  /* =========================================
     Checkout Eligibility
  ========================================= */
  
  export function isCartItemPurchasable(
    item: CartItemData
  ): boolean {
    return (
      isCartItemAvailable(item) &&
      isCartItemQuantityValid(item) &&
      Number.isFinite(item.price) &&
      item.price >= 0
    );
  }
  
  /* =========================================
     Selected Cart Items
  ========================================= */
  
  export function getSelectedCartItems(
    items: CartItemData[],
    selectedIds: string[]
  ): CartItemData[] {
    const selectedSet =
      new Set(selectedIds);
  
    return items.filter(
      (item) => selectedSet.has(item.id)
    );
  }
  
  /* =========================================
     Purchasable Cart Items
  ========================================= */
  
  export function getPurchasableCartItems(
    items: CartItemData[]
  ): CartItemData[] {
    return items.filter(
      isCartItemPurchasable
    );
  }
  
  /* =========================================
     Cart Totals
  ========================================= */
  
  export function calculateCartTotals(
    items: CartItemData[]
  ) {
    const subtotal =
      roundCartCurrency(
        items.reduce(
          (total, item) =>
            total +
            calculateCartItemTotal(item),
          0
        )
      );
  
    const savings =
      roundCartCurrency(
        items.reduce(
          (total, item) =>
            total +
            calculateCartItemSavings(item),
          0
        )
      );
  
    const totalQuantity =
      items.reduce(
        (total, item) =>
          total +
          normalizeCartQuantity(
            item.quantity
          ),
        0
      );
  
    return {
      itemCount: items.length,
  
      totalQuantity,
  
      subtotal,
  
      savings,
  
      originalSubtotal:
        roundCartCurrency(
          subtotal + savings
        ),
    };
  }