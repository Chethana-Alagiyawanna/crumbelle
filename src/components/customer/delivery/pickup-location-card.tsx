"use client";

import {
  Store,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  Circle,
  Info,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  PickupLocationCardProps,
} from "./types";

export function PickupLocationCard({
  location,
  isSelected = false,
  disabled = false,
  onSelect,
  className,
}: PickupLocationCardProps) {
  const unavailable =
    location.isAvailable === false;

  return (
    <article
      className={cn(
        "space-y-4 rounded-brand-lg border bg-white p-4",

        isSelected
          ? "border-burgundy ring-1 ring-burgundy"
          : "border-border",

        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-brand-md bg-blush">
          <Store className="h-6 w-6 text-burgundy" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="font-serif text-base font-semibold text-burgundy">
            {location.name}
          </h3>

          <p className="text-xs text-text-muted">
            {location.city}
          </p>

          <span className="mt-2 inline-flex rounded-full bg-success-light px-2 py-1 text-xs font-medium text-success">
            Free Pickup
          </span>
        </div>

        {onSelect && (
          <button
            type="button"
            aria-label={`Select ${location.name}`}
            aria-pressed={isSelected}
            disabled={disabled || unavailable}
            onClick={() => onSelect(location)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-burgundy hover:bg-blush disabled:opacity-40"
          >
            {isSelected ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </button>
        )}
      </div>

      <div className="space-y-3 border-t border-border-light pt-4">
        <div className="flex items-start gap-2 text-sm text-text-secondary">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />

          <span>{location.address}</span>
        </div>

        {location.openingHours && (
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Clock className="h-4 w-4 shrink-0 text-burgundy" />

            {location.openingHours}
          </div>
        )}

        {location.phone && (
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Phone className="h-4 w-4 shrink-0 text-burgundy" />

            {location.phone}
          </div>
        )}
      </div>

      {location.instructions && (
        <div className="flex items-start gap-2 rounded-brand-md bg-surface-muted p-3 text-xs text-text-secondary">
          <Info className="h-4 w-4 shrink-0 text-burgundy" />

          {location.instructions}
        </div>
      )}

      {unavailable && (
        <p className="rounded-brand-md bg-warning-light p-3 text-xs text-warning">
          Pickup is currently unavailable at this location.
        </p>
      )}
    </article>
  );
}