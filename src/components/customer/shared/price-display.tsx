import {
    cn,
    formatCurrency,
  } from "@/lib/utils";
  
  import {
    getPriceDetails,
    isValidPrice,
  } from "./price-utils";
  
  import {
    DiscountBadge,
  } from "./discount-badge";
  
  import {
    SavingsDisplay,
  } from "./savings-display";
  
  /* =========================================
     Price Display Types
  ========================================= */
  
  export type PriceDisplaySize =
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl";
  
  export type PriceDisplayLayout =
    | "inline"
    | "stacked";
  
  export interface PriceDisplayProps {
    price: number;
  
    originalPrice?: number | null;
  
    size?: PriceDisplaySize;
  
    layout?: PriceDisplayLayout;
  
    prefix?: string;
  
    suffix?: string;
  
    unit?: string;
  
    showOriginalPrice?: boolean;
  
    showDiscountBadge?: boolean;
  
    showSavings?: boolean;
  
    showSavingsPercentage?: boolean;
  
    startingFrom?: boolean;
  
    freeLabel?: string;
  
    unavailableLabel?: string;
  
    className?: string;
  
    priceClassName?: string;
  
    originalPriceClassName?: string;
  }
  
  /* =========================================
     Price Size Configuration
  ========================================= */
  
  const priceSizes: Record<
    PriceDisplaySize,
    string
  > = {
    xs: "text-xs",
  
    sm: "text-sm",
  
    md: "text-base",
  
    lg: "text-lg sm:text-xl",
  
    xl: "text-xl sm:text-2xl",
  
    "2xl": "text-2xl sm:text-3xl",
  };
  
  const originalPriceSizes: Record<
    PriceDisplaySize,
    string
  > = {
    xs: "text-[10px]",
  
    sm: "text-xs",
  
    md: "text-xs",
  
    lg: "text-xs sm:text-sm",
  
    xl: "text-sm sm:text-base",
  
    "2xl": "text-base sm:text-lg",
  };
  
  /* =========================================
     Price Display
  ========================================= */
  
  export function PriceDisplay({
    price,
  
    originalPrice,
  
    size = "md",
  
    layout = "inline",
  
    prefix,
  
    suffix,
  
    unit,
  
    showOriginalPrice = true,
  
    showDiscountBadge = false,
  
    showSavings = false,
  
    showSavingsPercentage = true,
  
    startingFrom = false,
  
    freeLabel,
  
    unavailableLabel = "Price unavailable",
  
    className,
  
    priceClassName,
  
    originalPriceClassName,
  }: PriceDisplayProps) {
    /* =========================================
       Invalid Price State
    ========================================= */
  
    if (!isValidPrice(price)) {
      return (
        <span
          className={cn(
            "text-sm text-text-muted",
  
            className
          )}
        >
          {unavailableLabel}
        </span>
      );
    }
  
    /* =========================================
       Pricing Details
    ========================================= */
  
    const details = getPriceDetails(
      price,
      originalPrice
    );
  
    const priceLabel =
      details.price === 0 && freeLabel
        ? freeLabel
        : formatCurrency(details.price);
  
    const prefixLabel =
      prefix ??
      (
        startingFrom
          ? "Starting from"
          : undefined
      );
  
    /* =========================================
       Component
    ========================================= */
  
    return (
      <div
        className={cn(
          "min-w-0 space-y-1.5",
  
          className
        )}
      >
        {/* Price Prefix */}
  
        {prefixLabel && (
          <span className="block text-xs text-text-muted">
            {prefixLabel}
          </span>
        )}
  
        {/* Price Group */}
  
        <div
          className={cn(
            "flex min-w-0 flex-wrap gap-x-2 gap-y-1",
  
            layout === "stacked"
              ? "flex-col items-start"
              : "items-baseline"
          )}
        >
          {/* Current Price */}
  
          <span className="inline-flex flex-wrap items-baseline gap-1">
            <span
              className={cn(
                "font-semibold text-burgundy",
                "tabular-nums",
  
                priceSizes[size],
  
                priceClassName
              )}
            >
              {details.hasDiscount && (
                <span className="sr-only">
                  Sale price:{" "}
                </span>
              )}
  
              {priceLabel}
            </span>
  
            {unit && (
              <span className="text-xs font-normal text-text-muted">
                / {unit}
              </span>
            )}
  
            {suffix && (
              <span className="text-xs text-text-muted">
                {suffix}
              </span>
            )}
          </span>
  
          {/* Original Price */}
  
          {showOriginalPrice &&
            details.hasDiscount &&
            details.originalPrice !== null && (
              <span
                className={cn(
                  "text-text-muted",
                  "line-through tabular-nums",
  
                  originalPriceSizes[size],
  
                  originalPriceClassName
                )}
              >
                <span className="sr-only">
                  Original price:{" "}
                </span>
  
                {formatCurrency(
                  details.originalPrice
                )}
              </span>
            )}
  
          {/* Discount Badge */}
  
          {showDiscountBadge && (
            <DiscountBadge
              price={details.price}
              originalPrice={
                details.originalPrice
              }
              size={
                size === "xs" ||
                size === "sm"
                  ? "sm"
                  : "md"
              }
            />
          )}
        </div>
  
        {/* Savings */}
  
        {showSavings && (
          <SavingsDisplay
            price={details.price}
            originalPrice={
              details.originalPrice
            }
            showPercentage={
              showSavingsPercentage
            }
          />
        )}
      </div>
    );
  }