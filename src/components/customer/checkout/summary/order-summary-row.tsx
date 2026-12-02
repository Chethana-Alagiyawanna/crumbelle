import {
    cn,
    formatCurrency,
  } from "@/lib/utils";
  
  import type {
    OrderSummaryRowProps,
  } from "./types";
  
  export function OrderSummaryRow({
    label,
  
    amount,
  
    value,
  
    variant = "default",
  
    description,
  
    showFree = false,
  
    className,
  }: OrderSummaryRowProps) {
    const formattedValue =
      value ??
      (
        amount === undefined
          ? "—"
          : amount === 0 && showFree
            ? "Free"
            : variant === "discount" &&
                amount > 0
              ? `− ${formatCurrency(amount)}`
              : formatCurrency(amount)
      );
  
    return (
      <div
        className={cn(
          "flex items-start justify-between gap-4",
  
          variant === "total"
            ? "text-lg font-semibold"
            : "text-sm",
  
          className
        )}
      >
        <div className="min-w-0">
          <p
            className={cn(
              variant === "total"
                ? "text-burgundy"
                : variant === "muted"
                  ? "text-text-muted"
                  : "text-text-secondary"
            )}
          >
            {label}
          </p>
  
          {description && (
            <p className="mt-1 text-xs text-text-muted">
              {description}
            </p>
          )}
        </div>
  
        <span
          className={cn(
            "shrink-0 text-right tabular-nums",
  
            variant === "discount"
              ? "font-medium text-success"
              : variant === "total"
                ? "font-semibold text-burgundy"
                : variant === "muted"
                  ? "text-text-muted"
                  : "font-medium text-text-primary",
  
            showFree &&
              amount === 0 &&
              value === undefined &&
              "text-success"
          )}
        >
          {formattedValue}
        </span>
      </div>
    );
  }