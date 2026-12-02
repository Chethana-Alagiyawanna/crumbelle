import {
    Tag,
    CheckCircle2,
  } from "lucide-react";
  
  import {
    cn,
    formatCurrency,
  } from "@/lib/utils";
  
  import {
    getPriceDetails,
    isValidPrice,
  } from "./price-utils";
  
  /* =========================================
     Savings Display Types
  ========================================= */
  
  export type SavingsDisplayVariant =
    | "text"
    | "badge"
    | "card";
  
  export interface SavingsDisplayProps {
    price: number;
  
    originalPrice?: number | null;
  
    variant?: SavingsDisplayVariant;
  
    showPercentage?: boolean;
  
    showIcon?: boolean;
  
    label?: string;
  
    className?: string;
  }
  
  /* =========================================
     Savings Display
  ========================================= */
  
  export function SavingsDisplay({
    price,
  
    originalPrice,
  
    variant = "text",
  
    showPercentage = true,
  
    showIcon = true,
  
    label = "You save",
  
    className,
  }: SavingsDisplayProps) {
    if (!isValidPrice(price)) {
      return null;
    }
  
    const {
      hasDiscount,
      savings,
      discountPercentage,
    } = getPriceDetails(
      price,
      originalPrice
    );
  
    if (!hasDiscount) {
      return null;
    }
  
    const Icon =
      variant === "card"
        ? CheckCircle2
        : Tag;
  
    return (
      <div
        className={cn(
          "flex flex-wrap items-center gap-1.5",
          "text-xs font-medium text-success",
  
          variant === "badge" &&
            "w-fit rounded-full bg-success-light px-3 py-1",
  
          variant === "card" &&
            "rounded-brand-md border border-success/20 bg-success-light p-3 text-sm",
  
          className
        )}
      >
        {showIcon && (
          <Icon
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          />
        )}
  
        <span>
          {label}{" "}
  
          <strong>
            {formatCurrency(savings)}
          </strong>
  
          {showPercentage &&
            discountPercentage > 0 && (
              <> ({discountPercentage}%)</>
            )}
        </span>
      </div>
    );
  }