"use client";

import { useId } from "react";

import {
  MessageSquare,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  DeliveryInstructionsProps,
} from "./types";

export function DeliveryInstructions({
  value,
  onChange,
  method = "delivery",
  maxLength = 500,
  disabled = false,
  error,
  className,
}: DeliveryInstructionsProps) {
  const id = useId();

  const label =
    method === "pickup"
      ? "Pickup Instructions"
      : "Delivery Instructions";

  return (
    <div
      className={cn(
        "space-y-2",
        className
      )}
    >
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-sm font-medium text-text-primary"
      >
        <MessageSquare className="h-4 w-4 text-burgundy" />

        {label}

        <span className="text-xs font-normal text-text-muted">
          (Optional)
        </span>
      </label>

      <textarea
        id={id}
        value={value}
        rows={4}
        maxLength={maxLength}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${id}-error`
            : `${id}-helper`
        }
        placeholder={
          method === "pickup"
            ? "Any special instructions for collecting your order..."
            : "Landmarks, delivery directions or special instructions..."
        }
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={cn(
          "w-full resize-y rounded-brand-md border bg-white px-4 py-3 text-sm text-text-primary",
          "placeholder:text-text-muted",
          "focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/10",
          "disabled:cursor-not-allowed disabled:opacity-50",

          error
            ? "border-danger"
            : "border-border"
        )}
      />

      <div className="flex items-start justify-between gap-3">
        {error ? (
          <p
            id={`${id}-error`}
            role="alert"
            className="text-xs text-danger"
          >
            {error}
          </p>
        ) : (
          <p
            id={`${id}-helper`}
            className="text-xs text-text-muted"
          >
            Help us prepare for a smooth{" "}
            {method === "pickup"
              ? "collection"
              : "delivery"}.
          </p>
        )}

        <span className="shrink-0 text-xs text-text-muted">
          {value.length}/{maxLength}
        </span>
      </div>
    </div>
  );
}