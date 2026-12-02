"use client";

import { cn } from "@/lib/utils";

import {
  Skeleton,
} from "@/components/ui/skeleton";

import {
  ErrorState,
} from "@/components/ui/error-state";

import {
    EmptyOrders,
  } from "@/components/customer/states/customer-empty-states";

import {
  OrderCard,
} from "./order-card";

import type {
  OrderListProps,
} from "./types";

export function OrderList({
  orders,
  isLoading = false,
  skeletonCount = 3,
  error,
  onRetry,
  onShop,
  className,
  ...actionHandlers
}: OrderListProps) {
  if (isLoading) {
    return (
      <div
        aria-busy="true"
        className={cn(
          "space-y-4",
          className
        )}
      >
        {Array.from(
          {
            length: Math.min(
              20,
              Math.max(1, skeletonCount)
            ),
          },
          (_, index) => (
            <div
              key={index}
              className="space-y-4 rounded-brand-lg border border-border bg-white p-5"
            >
              <div className="flex justify-between gap-3">
                <Skeleton className="h-6 w-32" />

                <Skeleton className="h-6 w-20" />
              </div>

              <div className="flex gap-3">
                <Skeleton
                  variant="rounded"
                  className="h-20 w-20"
                />

                <div className="flex-1 space-y-3">
                  <Skeleton className="h-5 w-3/4" />

                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>

              <Skeleton className="h-10 w-full" />
            </div>
          )
        )}
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load orders"
        description={error}
        onRetry={onRetry}
      />
    );
  }

  if (orders.length === 0) {
    return (
      <EmptyOrders
        onShop={onShop}
        className={className}
      />
    );
  }

  return (
    <section
      aria-label="Order history"
      className={cn(
        "space-y-5",
        className
      )}
    >
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          {...actionHandlers}
        />
      ))}
    </section>
  );
}