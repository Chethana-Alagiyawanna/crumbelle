"use client";

import {
  CheckCircle2,
  ShoppingBag,
  Truck,
  Eye,
} from "lucide-react";

import {
  cn,
  formatCurrency,
} from "@/lib/utils";

import {
  Button,
} from "@/components/ui/button";

import {
  PaymentStatusBadge,
} from "./payment-status-badge";

import {
  isOrderActive,
} from "./order-utils";

import type {
  OrderConfirmationProps,
} from "./types";

export function OrderConfirmation({
  order,
  onViewOrder,
  onTrackOrder,
  onContinueShopping,
  className,
}: OrderConfirmationProps) {
  return (
    <section
      className={cn(
        "mx-auto max-w-xl rounded-brand-xl border border-border bg-white p-6 text-center shadow-brand-md sm:p-10",
        className
      )}
    >
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success-light">
        <CheckCircle2 className="h-11 w-11 text-success" />
      </div>

      <h1 className="mt-6 font-serif text-2xl font-semibold text-burgundy sm:text-3xl">
        Thank You for Your Order!
      </h1>

      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        Your order has been received.
        Thank you for choosing Crumbelle
        for your special moments.
      </p>

      <dl className="mt-6 space-y-4 rounded-brand-lg bg-ivory p-5 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="text-sm text-text-muted">
            Order Number
          </dt>

          <dd className="font-semibold text-burgundy">
            #{order.orderNumber}
          </dd>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-light pt-4">
          <dt className="text-sm text-text-muted">
            Payment Status
          </dt>

          <dd>
            <PaymentStatusBadge
              status={order.paymentStatus}
            />
          </dd>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <dt className="text-sm text-text-muted">
            Fulfilment
          </dt>

          <dd className="text-sm font-medium text-text-primary">
            {order.fulfilmentMethod === "pickup"
              ? "Store Pickup"
              : "Home Delivery"}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border-light pt-4">
          <dt className="text-sm font-medium text-text-primary">
            Total Amount
          </dt>

          <dd className="text-lg font-semibold text-burgundy">
            {formatCurrency(order.total)}
          </dd>
        </div>
      </dl>

      <div className="mt-6 space-y-3">
        {onTrackOrder &&
          isOrderActive(order.status) && (
            <Button
              fullWidth
              size="lg"
              onClick={onTrackOrder}
            >
              <Truck className="h-5 w-5" />

              Track My Order
            </Button>
          )}

        {onViewOrder && (
          <Button
            fullWidth
            variant="outline"
            onClick={onViewOrder}
          >
            <Eye className="h-4 w-4" />

            View Order Details
          </Button>
        )}

        {onContinueShopping && (
          <Button
            fullWidth
            variant="outline"
            onClick={onContinueShopping}
          >
            <ShoppingBag className="h-4 w-4" />

            Continue Shopping
          </Button>
        )}
      </div>

      <p className="mt-8 font-serif text-sm italic text-gold-dark">
        Every slice, a little luxury.
      </p>
    </section>
  );
}