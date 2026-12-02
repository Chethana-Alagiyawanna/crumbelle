"use client";

import {
  useId,
  useState,
} from "react";

import {
  ChevronDown,
  ShoppingBag,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Skeleton,
} from "@/components/ui/skeleton";

import {
  CheckoutItem,
} from "./checkout-item";

import {
  calculateCartTotals,
} from "@/components/customer/cart/cart-utils";

import type {
  CheckoutItemListProps,
} from "./types";

export function CheckoutItemList({
  items,

  isLoading = false,

  showImages = true,

  showOptions = true,

  collapsible = false,

  defaultExpanded = true,

  className,
}: CheckoutItemListProps) {
  const contentId = useId();

  const [expanded, setExpanded] =
    useState(defaultExpanded);

  const totals =
    calculateCartTotals(items);

  const isExpanded =
    !collapsible || expanded;

  return (
    <section
      aria-label="Order items"
      className={cn(
        "space-y-4",

        className
      )}
    >
      {/* Section Header */}

      {collapsible ? (
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={contentId}
          onClick={() =>
            setExpanded(
              (previous) => !previous
            )
          }
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-text-primary">
            <ShoppingBag
              className="h-4 w-4 text-burgundy"
              aria-hidden="true"
            />

            Order Items
            {" "}
            ({totals.totalQuantity})
          </span>

          <ChevronDown
            className={cn(
              "h-4 w-4 text-text-muted transition-transform",
              "motion-reduce:transition-none",

              isExpanded &&
                "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
      ) : (
        <h3 className="font-sans text-sm font-semibold text-text-primary">
          Order Items
          {" "}
          ({totals.totalQuantity})
        </h3>
      )}

      {/* Item Collection */}

      <div
        id={contentId}
        hidden={!isExpanded}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <div className="space-y-4">
            {Array.from(
              { length: 3 },
              (_, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  {showImages && (
                    <Skeleton
                      variant="rounded"
                      className="h-16 w-16 shrink-0"
                    />
                  )}

                  <div className="flex-1 space-y-2">
                    <Skeleton
                      variant="text"
                      className="h-4 w-3/4"
                    />

                    <Skeleton
                      variant="text"
                      className="h-3 w-20"
                    />
                  </div>

                  <Skeleton
                    variant="text"
                    className="h-4 w-16"
                  />
                </div>
              )
            )}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-brand-md bg-surface-muted p-4 text-center text-sm text-text-muted">
            No items in this order.
          </div>
        ) : (
          <div className="divide-y divide-border-light">
            {items.map((item) => (
              <CheckoutItem
                key={item.id}
                item={item}
                showImage={showImages}
                showOptions={showOptions}
                className="py-3 first:pt-0 last:pb-0"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}