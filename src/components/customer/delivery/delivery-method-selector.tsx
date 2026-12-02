"use client";

import { useId } from "react";

import {
  Truck,
  Store,
  Clock,
} from "lucide-react";

import {
  cn,
  formatCurrency,
} from "@/lib/utils";

import type {
  DeliveryMethodSelectorProps,
} from "./types";

export function DeliveryMethodSelector({
  options,
  value,
  onChange,
  disabled = false,
  error,
  className,
}: DeliveryMethodSelectorProps) {
  const id = useId();

  return (
    <fieldset
      disabled={disabled}
      aria-describedby={
        error ? `${id}-error` : undefined
      }
      className={cn(
        "space-y-3",
        className
      )}
    >
      <legend className="mb-3 font-serif text-lg font-semibold text-burgundy">
        Fulfilment Method
      </legend>

      {options.map((option) => {
        const Icon =
          option.id === "delivery"
            ? Truck
            : Store;

        const selected =
          value === option.id;

        const unavailable =
          option.isAvailable === false;

        return (
          <label
            key={option.id}
            className={cn(
              "flex items-center gap-3 rounded-brand-lg border p-4 transition-colors",

              selected
                ? "border-burgundy bg-ivory ring-1 ring-burgundy"
                : "border-border bg-white hover:border-burgundy/40",

              unavailable || disabled
                ? "cursor-not-allowed opacity-50"
                : "cursor-pointer"
            )}
          >
            <input
              type="radio"
              name={id}
              value={option.id}
              checked={selected}
              disabled={unavailable || disabled}
              onChange={() =>
                onChange(option.id)
              }
              className="h-4 w-4 shrink-0 accent-burgundy"
            />

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-brand-md bg-blush">
              <Icon className="h-6 w-6 text-burgundy" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-semibold text-burgundy">
                {option.title}
              </p>

              <p className="text-xs text-text-muted">
                {option.description}
              </p>

              {option.estimatedTime && (
                <p className="mt-1 flex items-center gap-1 text-xs text-text-secondary">
                  <Clock className="h-3 w-3" />

                  {option.estimatedTime}
                </p>
              )}

              {unavailable &&
                option.unavailableReason && (
                  <p className="mt-1 text-xs text-danger">
                    {option.unavailableReason}
                  </p>
                )}
            </div>

            <span
              className={cn(
                "shrink-0 text-right text-sm font-semibold",

                option.fee === 0
                  ? "text-success"
                  : "text-burgundy"
              )}
            >
              {option.fee === undefined
                ? "Calculated later"
                : option.fee === 0
                  ? "Free"
                  : formatCurrency(option.fee)}
            </span>
          </label>
        );
      })}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs text-danger"
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}