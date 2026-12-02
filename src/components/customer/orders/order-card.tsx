"use client";

import {
  CalendarDays,
  Truck,
  Store,
} from "lucide-react";

import {
  cn,
  formatCurrency,
  formatDate,
} from "@/lib/utils";

import {
  OrderStatusBadge,
} from "./order-status-badge";

import {
  PaymentStatusBadge,
} from "./payment-status-badge";

import {
  OrderItem,
} from "./order-item";

import {
  OrderActions,
} from "./order-actions";

import {
  getOrderItemCount,
} from "./order-utils";

import type {
  OrderCardProps,
} from "./types";

export function OrderCard({
  order,
  maxVisibleItems = 2,
  showActions = true,
  className,
  ...actionHandlers
}: OrderCardProps) {
  const visibleItems =
    order.items.slice(
      0,
      Math.max(
        1,
        Math.trunc(maxVisibleItems)
      )
    );

  const hiddenItems =
    order.items.length -
    visibleItems.length;

  const isPickup =
    order.fulfilmentMethod === "pickup";

  const MethodIcon =
    isPickup ? Store : Truck;
    const itemCount = getOrderItemCount(order.items);

  return (
    <article
      className={cn(
        "overflow-hidden rounded-brand-lg border border-border bg-white shadow-brand-sm",
        className
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border-light bg-surface-muted p-4 sm:p-5">
        <div>
          <p className="text-xs text-text-muted">
            Order Number
          </p>

          <h3 className="mt-1 font-serif text-lg font-semibold text-burgundy">
            #{order.orderNumber}
          </h3>

          <p className="mt-2 flex items-center gap-1.5 text-xs text-text-muted">
            <CalendarDays className="h-3.5 w-3.5" />

            {formatDate(order.createdAt)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <OrderStatusBadge
            status={order.status}
          />

          <PaymentStatusBadge
            status={order.paymentStatus}
          />
        </div>
      </header>

      <div className="px-4 sm:px-5">
        <div className="divide-y divide-border-light">
          {visibleItems.map((item) => (
            <OrderItem
              key={item.id}
              item={item}
            />
          ))}
        </div>

        {hiddenItems > 0 && (
          <p className="border-t border-border-light py-3 text-xs text-text-muted">
            + {hiddenItems} more{" "}
            {hiddenItems === 1
              ? "product"
              : "products"}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-light p-4 sm:p-5">
        <div>
          <p className="flex items-center gap-2 text-xs font-medium text-text-secondary">
            <MethodIcon className="h-4 w-4 text-burgundy" />

            {isPickup
              ? "Store Pickup"
              : "Home Delivery"}
          </p>

          <p className="mt-1 text-xs text-text-muted">
          {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-text-muted">
            Total Amount
          </p>

          <p className="text-lg font-semibold text-burgundy">
            {formatCurrency(order.total)}
          </p>
        </div>
      </div>

      {showActions && (
        <div className="border-t border-border-light p-4 sm:p-5">
          <OrderActions
            order={order}
            {...actionHandlers}
          />
        </div>
      )}
    </article>
  );
}