"use client";

import { useId } from "react";

import {
  Clock,
  CheckCircle2,
} from "lucide-react";

import {
  cn,
  formatCurrency,
} from "@/lib/utils";

import {
  Skeleton,
} from "@/components/ui/skeleton";

import {
  isTimeSlotAvailable,
} from "./delivery-utils";

import type {
  TimeSlotSelectorProps,
} from "./types";

export function TimeSlotSelector({
  slots,
  selectedId,
  onChange,
  isLoading = false,
  disabled = false,
  showCapacity = false,
  error,
  className,
}: TimeSlotSelectorProps) {
  const id = useId();

  return (
    <fieldset
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      aria-describedby={
        error ? `${id}-error` : undefined
      }
      className={cn(
        "space-y-3",
        className
      )}
    >
      <legend className="mb-3 text-sm font-medium text-text-primary">
        Available Time Slots
      </legend>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3">
          {Array.from(
            { length: 4 },
            (_, index) => (
              <Skeleton
                key={index}
                variant="rounded"
                className="h-24 w-full"
              />
            )
          )}
        </div>
      ) : slots.length === 0 ? (
        <p className="rounded-brand-md bg-surface-muted p-4 text-center text-sm text-text-muted">
          No time slots are available for this date.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {slots.map((slot) => {
            const selected =
              selectedId === slot.id;

            const available =
              isTimeSlotAvailable(slot);

            return (
              <label
                key={slot.id}
                className={cn(
                  "relative flex flex-col items-center gap-2 rounded-brand-md border p-3 text-center",
                  "focus-within:ring-2 focus-within:ring-burgundy",

                  selected
                    ? "border-burgundy bg-blush"
                    : "border-border bg-white",

                  available && !disabled
                    ? "cursor-pointer hover:border-burgundy"
                    : "cursor-not-allowed opacity-50"
                )}
              >
                <input
                  type="radio"
                  name={id}
                  value={slot.id}
                  checked={selected}
                  disabled={!available || disabled}
                  onChange={() => onChange(slot)}
                  className="sr-only"
                />

                {selected ? (
                  <CheckCircle2 className="h-5 w-5 text-burgundy" />
                ) : (
                  <Clock className="h-5 w-5 text-burgundy" />
                )}

                <span className="text-xs font-medium text-text-primary sm:text-sm">
                  {slot.label}
                </span>

                <span
                  className={cn(
                    "text-[11px]",

                    available
                      ? "text-success"
                      : "text-danger"
                  )}
                >
                  {!available
                    ? "Unavailable"
                    : showCapacity &&
                        slot.remainingCapacity !== undefined
                      ? `${slot.remainingCapacity} slots remaining`
                      : "Available"}
                </span>

                {available &&
                  (slot.additionalFee ?? 0) > 0 && (
                    <span className="text-xs font-medium text-burgundy">
                      + {formatCurrency(
                        slot.additionalFee ?? 0
                      )}
                    </span>
                  )}
              </label>
            );
          })}
        </div>
      )}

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