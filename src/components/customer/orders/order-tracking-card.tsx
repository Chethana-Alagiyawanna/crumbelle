"use client";

import {
  CalendarDays,
  Clock,
  MapPin,
  Truck,
  Store,
  RefreshCw,
  Headphones,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Button,
} from "@/components/ui/button";

import {
  formatDeliveryDate,
} from "@/components/customer/delivery/delivery-utils";

import {
  OrderStatusBadge,
} from "./order-status-badge";

import {
  OrderTimeline,
} from "./order-timeline";

import type {
  OrderTrackingCardProps,
} from "./types";

export function OrderTrackingCard({
  order,
  onRefresh,
  isRefreshing = false,
  onContactSupport,
  className,
}: OrderTrackingCardProps) {
  const isPickup =
    order.fulfilmentMethod === "pickup";

  const MethodIcon =
    isPickup ? Store : Truck;

  return (
    <section
      aria-busy={isRefreshing}
      className={cn(
        "space-y-6 rounded-brand-lg border border-border bg-white p-5 shadow-brand-sm sm:p-6",
        className
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-semibold text-burgundy">
            Track Your Order
          </h2>

          <p className="mt-1 text-xs text-text-muted">
            #{order.orderNumber}
          </p>
        </div>

        {onRefresh && (
          <Button
            size="sm"
            variant="outline"
            isLoading={isRefreshing}
            disabled={isRefreshing}
            onClick={onRefresh}
          >
            <RefreshCw className="h-4 w-4" />

            Refresh
          </Button>
        )}
      </header>

      <div className="space-y-4 rounded-brand-lg bg-ivory p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-burgundy">
            <MethodIcon className="h-5 w-5" />

            {isPickup
              ? "Store Pickup"
              : "Home Delivery"}
          </div>

          <OrderStatusBadge
            status={order.status}
          />
        </div>

        {order.status !== "cancelled" && (
          <>
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />

              <div>
                <p className="text-xs text-text-muted">
                  Scheduled{" "}
                  {isPickup
                    ? "Pickup"
                    : "Delivery"}
                </p>

                <p className="mt-1 text-sm font-semibold text-burgundy">
                  {order.deliveryDate
                    ? formatDeliveryDate(
                        order.deliveryDate
                      )
                    : "To be confirmed"}
                </p>
              </div>
            </div>

            {order.timeSlot && (
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <Clock className="h-4 w-4 shrink-0 text-burgundy" />

                {order.timeSlot}
              </div>
            )}

            <div className="flex items-start gap-3 text-sm text-text-secondary">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />

              <p className="min-w-0 break-words">
                {(isPickup
                  ? order.pickupLocation
                  : order.deliveryAddress) ||
                  "Location to be confirmed"}
              </p>
            </div>
          </>
        )}
      </div>

      <OrderTimeline
        status={order.status}
        fulfilmentMethod={
          order.fulfilmentMethod
        }
        history={order.statusHistory}
        cancellationReason={
          order.cancellationReason
        }
      />

      {onContactSupport && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-light pt-5">
          <div>
            <p className="text-sm font-medium text-text-primary">
              Need help with your order?
            </p>

            <p className="text-xs text-text-muted">
              Contact our customer support team.
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onContactSupport}
          >
            <Headphones className="h-4 w-4" />

            Contact Support
          </Button>
        </div>
      )}
    </section>
  );
}