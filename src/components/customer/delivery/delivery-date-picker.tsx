"use client";

import { useId } from "react";

import {
  CalendarDays,
  AlertCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  formatDeliveryDate,
  isDeliveryDateAvailable,
  getTodayDateString,
} from "./delivery-utils";

import type {
  DeliveryDatePickerProps,
} from "./types";

export function DeliveryDatePicker({
  value,
  onChange,
  minDate,
  maxDate,
  unavailableDates = [],
  method = "delivery",
  disabled = false,
  required = true,
  error,
  className,
}: DeliveryDatePickerProps) {
  const id = useId();

  const effectiveMinDate =
    minDate ?? getTodayDateString();

  const label =
    method === "pickup"
      ? "Pickup Date"
      : "Delivery Date";

  const isAvailable =
    !value ||
    isDeliveryDateAvailable(
      value,
      effectiveMinDate,
      maxDate,
      unavailableDates
    );

  const errorMessage =
    error ||
    (!isAvailable
      ? "This date is unavailable. Please choose another date."
      : undefined);

  return (
    <div
      className={cn(
        "space-y-2",
        className
      )}
    >
      <label
        htmlFor={id}
        className="block text-sm font-medium text-text-primary"
      >
        {label}

        {required && (
          <span className="ml-1 text-danger">
            *
          </span>
        )}
      </label>

      <input
        id={id}
        type="date"
        value={value}
        min={effectiveMinDate}
        max={maxDate}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={
          errorMessage
            ? `${id}-error`
            : `${id}-helper`
        }
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={cn(
          "min-h-12 w-full rounded-brand-md border bg-white px-4 py-3 text-sm text-text-primary",
          "focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/10",
          "disabled:cursor-not-allowed disabled:opacity-50",

          errorMessage
            ? "border-danger"
            : "border-border"
        )}
      />

      {errorMessage ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-start gap-2 text-xs text-danger"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />

          {errorMessage}
        </p>
      ) : (
        <p
          id={`${id}-helper`}
          className="flex items-center gap-2 text-xs text-text-muted"
        >
          <CalendarDays className="h-4 w-4 text-burgundy" />

          {value
            ? formatDeliveryDate(value)
            : "Select your preferred date."}
        </p>
      )}
    </div>
  );
}