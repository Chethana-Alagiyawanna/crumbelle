"use client";

import {
  useEffect,
  useRef,
} from "react";

import Link from "next/link";

import {
  X,
  ShoppingBag,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import {
  formatCurrency,
} from "@/lib/utils";

import {
  Skeleton,
} from "@/components/ui/skeleton";

import {
  calculateCartTotals,
  isCartItemPurchasable,
} from "./cart-utils";

import {
  MiniCartItem,
} from "./mini-cart-item";

import type {
  MiniCartDrawerProps,
} from "./types";

export function MiniCartDrawer({
  isOpen,

  items,

  updatingIds = [],

  removingIds = [],

  isLoading = false,

  disabled = false,

  onClose,

  onQuantityChange,

  onRemove,
}: MiniCartDrawerProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const closeButtonRef =
    useRef<HTMLButtonElement>(null);

  const totals =
    calculateCartTotals(items);

  const updatingSet =
    new Set(updatingIds);

  const removingSet =
    new Set(removingIds);

  const hasInvalidItems =
    items.some(
      (item) =>
        !isCartItemPurchasable(item)
    );

  const isBusy =
    updatingIds.length > 0 ||
    removingIds.length > 0;

  const canCheckout =
    items.length > 0 &&
    !hasInvalidItems &&
    !isLoading &&
    !isBusy &&
    !disabled;

  /* =========================================
     Dialog Lifecycle
  ========================================= */

  useEffect(() => {
    const dialog =
      dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();

      closeButtonRef.current?.focus();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  /* =========================================
     Scroll Lock
  ========================================= */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Shopping cart drawer"
      onCancel={(event) => {
        event.preventDefault();

        onClose();
      }}
      onClick={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 backdrop:bg-black/50"
    >
      <aside className="ml-auto flex h-full w-full max-w-md flex-col bg-white shadow-brand-lg">

        {/* Drawer Header */}

        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border p-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-6 w-6 text-burgundy" />

            <div>
              <h2 className="font-serif text-xl font-semibold text-burgundy">
                Your Cart
              </h2>

              <p className="text-xs text-text-muted">
                {totals.totalQuantity}{" "}
                {totals.totalQuantity === 1
                  ? "item"
                  : "items"}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close shopping cart"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-burgundy hover:bg-blush"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Drawer Content */}

        <div
          aria-busy={isLoading}
          className="min-h-0 flex-1 overflow-y-auto px-5"
        >
          {isLoading ? (
            <div className="space-y-5 py-5">
              {Array.from(
                { length: 3 },
                (_, index) => (
                  <div
                    key={index}
                    className="flex gap-3"
                  >
                    <Skeleton
                      variant="rounded"
                      className="h-20 w-20 shrink-0"
                    />

                    <div className="flex-1 space-y-3">
                      <Skeleton
                        variant="text"
                        className="h-4 w-3/4"
                      />

                      <Skeleton
                        variant="text"
                        className="h-3 w-20"
                      />

                      <Skeleton
                        variant="rounded"
                        className="h-9 w-28"
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          ) : items.length === 0 ? (
            <div className="flex min-h-full flex-col items-center justify-center gap-4 py-10 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blush">
                <ShoppingBag className="h-9 w-9 text-burgundy" />
              </div>

              <h3 className="font-serif text-xl font-semibold text-burgundy">
                Your cart is empty
              </h3>

              <p className="max-w-64 text-sm text-text-muted">
                Discover something delicious
                from our cake collection.
              </p>

              <Link
                href="/shop"
                onClick={onClose}
                className="rounded-brand-md bg-burgundy px-5 py-3 text-sm font-medium text-white hover:bg-burgundy-dark"
              >
                Explore Cakes
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <MiniCartItem
                key={item.id}
                item={item}
                isUpdating={
                  updatingSet.has(item.id)
                }
                isRemoving={
                  removingSet.has(item.id)
                }
                disabled={disabled}
                onQuantityChange={
                  onQuantityChange
                }
                onRemove={onRemove}
                onNavigate={onClose}
              />
            ))
          )}
        </div>

        {/* Drawer Footer */}

        {!isLoading &&
          items.length > 0 && (
            <footer className="shrink-0 space-y-4 border-t border-border bg-white p-5">

              {hasInvalidItems && (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-brand-sm bg-warning-light p-3 text-xs text-warning"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />

                  Please update or remove
                  unavailable items before
                  checking out.
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-text-primary">
                  Subtotal
                </span>

                <span className="text-xl font-semibold text-burgundy">
                  {formatCurrency(
                    totals.subtotal
                  )}
                </span>
              </div>

              {totals.savings > 0 && (
                <div className="flex justify-between text-xs text-success">
                  <span>Total savings</span>

                  <span>
                    {formatCurrency(
                      totals.savings
                    )}
                  </span>
                </div>
              )}

              <p className="text-xs text-text-muted">
                Delivery charges and applicable
                discounts are calculated at
                checkout.
              </p>

              {canCheckout ? (
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-brand-md bg-burgundy px-4 py-3 text-sm font-medium text-white hover:bg-burgundy-dark"
                >
                  Checkout

                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="min-h-12 w-full cursor-not-allowed rounded-brand-md bg-burgundy px-4 py-3 text-sm font-medium text-white opacity-50"
                >
                  Checkout
                </button>
              )}

              <Link
                href="/cart"
                onClick={onClose}
                className="flex min-h-11 w-full items-center justify-center rounded-brand-md border border-burgundy px-4 py-2 text-sm font-medium text-burgundy hover:bg-blush"
              >
                View Shopping Cart
              </Link>

              <button
                type="button"
                onClick={onClose}
                className="w-full text-center text-xs font-medium text-text-muted hover:text-burgundy"
              >
                Continue Shopping
              </button>
            </footer>
          )}
      </aside>
    </dialog>
  );
}