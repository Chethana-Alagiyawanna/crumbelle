/* =========================================
   Pricing Types
========================================= */

export interface PriceDetails {
    price: number;
    originalPrice: number | null;
    hasDiscount: boolean;
    savings: number;
    discountPercentage: number;
  }
  
  /* =========================================
     Price Validation
  ========================================= */
  
  export function isValidPrice(
    price: unknown
  ): price is number {
    return (
      typeof price === "number" &&
      Number.isFinite(price) &&
      price >= 0
    );
  }
  
  /* =========================================
     Round Currency
  ========================================= */
  
  export function roundCurrency(
    amount: number
  ): number {
    return Math.round(
      (amount + Number.EPSILON) * 100
    ) / 100;
  }
  
  /* =========================================
     Price Details
  ========================================= */
  
  export function getPriceDetails(
    price: number,
    originalPrice?: number | null
  ): PriceDetails {
    if (!isValidPrice(price)) {
      throw new RangeError(
        "Price must be a finite, non-negative number."
      );
    }
  
    const currentPrice =
      roundCurrency(price);
  
    const previousPrice =
      isValidPrice(originalPrice)
        ? roundCurrency(originalPrice)
        : null;
  
    const hasDiscount =
      previousPrice !== null &&
      previousPrice > currentPrice &&
      previousPrice > 0;
  
    const savings =
      hasDiscount && previousPrice !== null
        ? roundCurrency(
            previousPrice - currentPrice
          )
        : 0;
  
    const discountPercentage =
      hasDiscount && previousPrice !== null
        ? Math.floor(
            (savings / previousPrice) * 100 +
              1e-9
          )
        : 0;
  
    return {
      price: currentPrice,
  
      originalPrice:
        hasDiscount
          ? previousPrice
          : null,
  
      hasDiscount,
  
      savings,
  
      discountPercentage,
    };
  }
  
  /* =========================================
     Calculate Savings
  ========================================= */
  
  export function calculateSavings(
    price: number,
    originalPrice?: number | null
  ): number {
    return getPriceDetails(
      price,
      originalPrice
    ).savings;
  }
  
  /* =========================================
     Calculate Discount Percentage
  ========================================= */
  
  export function calculateDiscountPercentage(
    price: number,
    originalPrice?: number | null
  ): number {
    return getPriceDetails(
      price,
      originalPrice
    ).discountPercentage;
  }
  
  /* =========================================
     Calculate Quantity Total
  ========================================= */
  
  export function calculateQuantityTotal(
    price: number,
    quantity: number
  ): number {
    if (!isValidPrice(price)) {
      throw new RangeError(
        "Invalid product price."
      );
    }
  
    if (
      !Number.isSafeInteger(quantity) ||
      quantity < 0
    ) {
      throw new RangeError(
        "Quantity must be a non-negative integer."
      );
    }
  
    return roundCurrency(
      roundCurrency(price) * quantity
    );
  }