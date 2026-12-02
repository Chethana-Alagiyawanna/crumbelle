"use client";

import Link from "next/link";

import {
  ShoppingBag,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Skeleton,
} from "@/components/ui/skeleton";

import {
  EmptyState,
} from "@/components/ui/empty-state";

import {
  ErrorState,
} from "@/components/ui/error-state";

import { CartItem } from "./cart-item";

import type {
  CartItemListProps,
} from "./types";

export function CartItemList({
  items,

  selectedIds = [],

  updatingIds = [],

  removingIds = [],

  isLoading = false,

  disabled = false,

  error = null,

  showSelection = true,

  showMoveToWishlist = true,

  onQuantityChange,

  onRemove,

  onSelect,

  onMoveToWishlist,

  onRetry,

  className,
}: CartItemListProps) {
  const selectedSet =
    new Set(selectedIds);

  const updatingSet =
    new Set(updatingIds);

  const removingSet =
    new Set(removingIds);

  /* Loading State */

  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading shopping cart"
        className={cn(
          "space-y-4",
          className
        )}
      >
        {Array.from(
          { length: 3 },
          (_, index) => (
            <div
              key={index}
              className="space-y-4 rounded-brand-lg border border-border bg-white p-5"
            >
              <div className="flex gap-4">
                <Skeleton
                  variant="rounded"
                  className="h-24 w-24 shrink-0"
                />

                <div className="flex-1 space-y-3">
                  <Skeleton
                    variant="text"
                    className="h-5 w-3/4"
                  />

                  <Skeleton
                    variant="text"
                    className="h-3 w-1/2"
                  />

                  <Skeleton
                    variant="text"
                    className="h-4 w-24"
                  />
                </div>
              </div>

              <div className="flex justify-between border-t border-border-light pt-4">
                <Skeleton
                  variant="rounded"
                  className="h-9 w-28"
                />

                <Skeleton
                  variant="text"
                  className="h-5 w-24"
                />
              </div>
            </div>
          )
        )}
      </div>
    );
  }

  /* Error State */

  if (error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load your cart"
          description={error}
          onRetry={onRetry}
        />
      </div>
    );
  }

  /* Empty State */

  if (items.length === 0) {
    return (
      <div className={className}>
        <EmptyState
          title="Your cart is empty"
          description="Discover our handcrafted cakes and find something special for your next celebration."
          icon={ShoppingBag}
          action={
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-brand-md bg-burgundy px-5 py-3 text-sm font-medium text-white hover:bg-burgundy-dark"
            >
              Explore Cakes
            </Link>
          }
        />
      </div>
    );
  }

  /* Cart Items */

  return (
    <section
      aria-label="Shopping cart items"
      className={cn(
        "space-y-4",
        className
      )}
    >
      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          isSelected={
            selectedSet.has(item.id)
          }
          isUpdating={
            updatingSet.has(item.id)
          }
          isRemoving={
            removingSet.has(item.id)
          }
          disabled={disabled}
          showSelection={showSelection}
          showMoveToWishlist={
            showMoveToWishlist
          }
          onQuantityChange={
            onQuantityChange
          }
          onRemove={onRemove}
          onSelect={onSelect}
          onMoveToWishlist={
            onMoveToWishlist
          }
        />
      ))}
    </section>
  );
}