/* =========================================
   Quantity Types
========================================= */

export interface QuantityLimits {
    min: number;
    max: number;
    isAvailable: boolean;
  }
  
  /* =========================================
     Normalize Quantity Limits
  ========================================= */
  
  export function getQuantityLimits(
    min = 1,
    max = 99,
    stockQuantity?: number
  ): QuantityLimits {
    const minimum =
      Number.isSafeInteger(min)
        ? Math.max(1, min)
        : 1;
  
    const maximum =
      Number.isSafeInteger(max)
        ? Math.max(0, max)
        : 99;
  
    const stock =
      typeof stockQuantity === "number" &&
      Number.isFinite(stockQuantity)
        ? Math.max(
            0,
            Math.floor(stockQuantity)
          )
        : maximum;
  
    const availableMaximum =
      Math.min(maximum, stock);
  
    const isAvailable =
      availableMaximum >= minimum;
  
    return {
      min: isAvailable ? minimum : 0,
  
      max: isAvailable
        ? availableMaximum
        : 0,
  
      isAvailable,
    };
  }
  
  /* =========================================
     Clamp Quantity
  ========================================= */
  
  export function clampQuantity(
    quantity: number,
    min = 1,
    max = 99
  ): number {
    if (max < min) {
      return 0;
    }
  
    const normalizedQuantity =
      Number.isFinite(quantity)
        ? Math.floor(quantity)
        : min;
  
    return Math.min(
      max,
      Math.max(min, normalizedQuantity)
    );
  }
  
  /* =========================================
     Normalize Quantity Step
  ========================================= */
  
  export function normalizeQuantityStep(
    step: number
  ): number {
    return (
      Number.isSafeInteger(step) &&
      step > 0
    )
      ? step
      : 1;
  }
  
  /* =========================================
     Increase Quantity
  ========================================= */
  
  export function increaseQuantity(
    quantity: number,
    max: number,
    step = 1
  ): number {
    return Math.min(
      max,
      quantity + normalizeQuantityStep(step)
    );
  }
  
  /* =========================================
     Decrease Quantity
  ========================================= */
  
  export function decreaseQuantity(
    quantity: number,
    min: number,
    step = 1
  ): number {
    return Math.max(
      min,
      quantity - normalizeQuantityStep(step)
    );
  }