import {
    CheckCircle2,
  } from "lucide-react";
  
  import {
    cn,
    formatCurrency,
  } from "@/lib/utils";
  
  import {
    OrderSummaryRow,
  } from "./order-summary-row";
  
  import type {
    OrderTotalsProps,
  } from "./types";
  
  export function OrderTotals({
    totals,
  
    showProductSavings = true,
  
    showZeroDiscounts = false,
  
    showDelivery = true,
  
    showTax = true,
  
    showTotalSavings = true,
  
    deliveryPending = false,
  
    className,
  }: OrderTotalsProps) {
    return (
      <div
        className={cn(
          "space-y-3",
  
          className
        )}
      >
        {/* Subtotal */}
  
        <OrderSummaryRow
          label="Subtotal"
          amount={totals.subtotal}
        />
  
        {/* Product Savings */}
  
        {showProductSavings &&
          totals.productSavings > 0 && (
            <OrderSummaryRow
              label="Product savings"
              amount={totals.productSavings}
              variant="discount"
              description="Already included in subtotal"
            />
          )}
  
        {/* Coupon Discount */}
  
        {(showZeroDiscounts ||
          totals.couponDiscount > 0) && (
          <OrderSummaryRow
            label="Coupon discount"
            amount={totals.couponDiscount}
            variant="discount"
          />
        )}
  
        {/* Additional Discount */}
  
        {(showZeroDiscounts ||
          totals.additionalDiscount > 0) && (
          <OrderSummaryRow
            label="Additional discount"
            amount={
              totals.additionalDiscount
            }
            variant="discount"
          />
        )}
  
        {/* Delivery Fee */}
  
        {showDelivery && (
          <OrderSummaryRow
            label="Delivery fee"
            amount={totals.deliveryFee}
            value={
              deliveryPending
                ? "Calculated at checkout"
                : undefined
            }
            showFree={!deliveryPending}
            variant={
              deliveryPending
                ? "muted"
                : "default"
            }
          />
        )}
  
        {/* Tax */}
  
        {showTax &&
          totals.taxAmount > 0 && (
            <OrderSummaryRow
              label="Tax"
              amount={totals.taxAmount}
            />
          )}
  
        {/* Additional Charges */}
  
        {totals.additionalFee > 0 && (
          <OrderSummaryRow
            label="Additional charges"
            amount={totals.additionalFee}
          />
        )}
  
        {/* Final Total */}
  
        <div
          aria-live="polite"
          className="border-t border-border pt-4"
        >
          <OrderSummaryRow
            label={
              deliveryPending
                ? "Estimated Total"
                : "Order Total"
            }
            amount={totals.total}
            variant="total"
          />
        </div>
  
        {/* Savings Message */}
  
        {showTotalSavings &&
          totals.totalSavings > 0 && (
            <div className="flex items-center gap-2 rounded-brand-md bg-success-light p-3 text-xs font-medium text-success">
              <CheckCircle2
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
  
              You save{" "}
              {formatCurrency(
                totals.totalSavings
              )}{" "}
              on this order.
            </div>
          )}
      </div>
    );
  }