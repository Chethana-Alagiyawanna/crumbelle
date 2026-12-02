"use client";

import {
  Truck,
  Store,
  MapPin,
  CalendarDays,
  Clock,
  MessageSquare,
  Pencil,
} from "lucide-react";

import {
  cn,
  formatCurrency,
} from "@/lib/utils";

import {
  formatCustomerAddress,
  formatDeliveryDate,
} from "./delivery-utils";

import type {
  FulfilmentSummaryProps,
} from "./types";

export function FulfilmentSummary({
  method,
  address,
  pickupLocation,
  date,
  timeSlot,
  instructions,
  fee,
  onEdit,
  className,
}: FulfilmentSummaryProps) {
  const isPickup =
    method === "pickup";

  const MethodIcon =
    isPickup ? Store : Truck;

  return (
    <section
      className={cn(
        "space-y-4 rounded-brand-lg border border-border bg-white p-5 shadow-brand-sm",
        className
      )}
    >
      <header className="flex items-center justify-between gap-3">
        <h2 className="font-serif text-lg font-semibold text-burgundy">
          {isPickup
            ? "Pickup Details"
            : "Delivery Details"}
        </h2>

        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="flex items-center gap-2 text-xs font-medium text-burgundy hover:underline"
          >
            <Pencil className="h-3.5 w-3.5" />

            Edit
          </button>
        )}
      </header>

      <div className="space-y-4 border-t border-border-light pt-4">
        <div className="flex items-center gap-3">
          <MethodIcon className="h-5 w-5 shrink-0 text-burgundy" />

          <span className="text-sm font-semibold text-text-primary">
            {isPickup
              ? "Store Pickup"
              : "Home Delivery"}
          </span>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />

          <div className="min-w-0 space-y-1 text-sm">
            {isPickup ? (
              pickupLocation ? (
                <>
                  <p className="font-medium text-text-primary">
                    {pickupLocation.name}
                  </p>

                  <p className="break-words text-text-secondary">
                    {pickupLocation.address}
                  </p>
                </>
              ) : (
                <p className="text-warning">
                  Pickup location not selected
                </p>
              )
            ) : address ? (
              <>
                <p className="font-medium text-text-primary">
                  {address.recipientName}
                </p>

                <p className="break-words text-text-secondary">
                  {formatCustomerAddress(address)}
                </p>

                <p className="text-xs text-text-muted">
                  {address.phone}
                </p>
              </>
            ) : (
              <p className="text-warning">
                Delivery address not selected
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <CalendarDays className="h-4 w-4 shrink-0 text-burgundy" />

          <span className="text-sm text-text-secondary">
            {date
              ? formatDeliveryDate(date)
              : "Date not selected"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Clock className="h-4 w-4 shrink-0 text-burgundy" />

          <span className="text-sm text-text-secondary">
            {timeSlot?.label ??
              "Time slot not selected"}
          </span>
        </div>

        {instructions?.trim() && (
          <div className="flex items-start gap-3">
            <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />

            <p className="min-w-0 whitespace-pre-wrap break-words text-sm text-text-secondary">
              {instructions}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border-light pt-4">
        <span className="text-sm font-medium text-text-primary">
          Fulfilment Fee
        </span>

        <span
          className={cn(
            "text-sm font-semibold",

            fee === 0
              ? "text-success"
              : "text-burgundy"
          )}
        >
          {fee === undefined
            ? "Pending"
            : fee === 0
              ? "Free"
              : formatCurrency(fee)}
        </span>
      </div>
    </section>
  );
}