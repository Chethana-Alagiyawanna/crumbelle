"use client";

import {
  Tag,
  CheckCircle2,
  X,
  LoaderCircle,
} from "lucide-react";

import {
  cn,
  formatCurrency,
} from "@/lib/utils";

import {
  Input,
} from "@/components/ui/input";

import {
  Button,
} from "@/components/ui/button";

import {
  normalizeCouponCode,
  isValidCouponCode,
} from "./order-summary-utils";

import type {
  CouponInputProps,
} from "./types";

export function CouponInput({
  value,

  appliedCoupon = null,

  error = null,

  isApplying = false,

  isRemoving = false,

  disabled = false,

  onChange,

  onApply,

  onRemove,

  className,
}: CouponInputProps) {
  const normalizedCode =
    normalizeCouponCode(value);

  const isBusy =
    isApplying || isRemoving;

  const canApply =
    !disabled &&
    !isBusy &&
    isValidCouponCode(
      normalizedCode
    );

  function handleApply() {
    if (!canApply) {
      return;
    }

    onApply(normalizedCode);
  }

  return (
    <section
      aria-label="Promotional code"
      className={cn(
        "space-y-3",

        className
      )}
    >
      <div className="flex items-center gap-2">
        <Tag
          className="h-4 w-4 text-burgundy"
          aria-hidden="true"
        />

        <h3 className="font-sans text-sm font-semibold text-text-primary">
          Promotional Code
        </h3>
      </div>

      {appliedCoupon ? (
        <div
          className="flex items-start gap-3 rounded-brand-md border border-success/20 bg-success-light p-3"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-success"
            aria-hidden="true"
          />

          <div
            role="status"
            className="min-w-0 flex-1"
          >
            <p className="break-all text-sm font-semibold text-success">
              {appliedCoupon.code}
            </p>

            <p className="mt-1 text-xs text-success">
              {formatCurrency(
                appliedCoupon.discountAmount
              )}{" "}
              discount applied
            </p>

            {appliedCoupon.description && (
              <p className="mt-1 text-xs text-text-secondary">
                {appliedCoupon.description}
              </p>
            )}
          </div>

          {onRemove && (
            <button
              type="button"
              aria-label="Remove promotional code"
              disabled={
                disabled || isBusy
              }
              onClick={onRemove}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-success hover:bg-success/10 disabled:opacity-50"
            >
              {isRemoving ? (
                <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" />
              ) : (
                <X className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <Input
                value={value}
                aria-label="Promotional code"
                placeholder="Enter coupon code"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={40}
                disabled={
                  disabled || isBusy
                }
                error={
                  error ?? undefined
                }
                onChange={(event) =>
                  onChange(
                    event.target.value.toUpperCase()
                  )
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter"
                  ) {
                    event.preventDefault();

                    handleApply();
                  }
                }}
              />
            </div>

            <Button
              type="button"
              variant="outline"
              isLoading={isApplying}
              disabled={!canApply}
              onClick={handleApply}
              className="shrink-0"
            >
              Apply
            </Button>
          </div>

          {!error && (
            <p className="text-xs text-text-muted">
              Enter your promotional code
              to receive an eligible discount.
            </p>
          )}
        </div>
      )}

      {appliedCoupon && error && (
        <p
          role="alert"
          className="text-xs text-danger"
        >
          {error}
        </p>
      )}
    </section>
  );
}