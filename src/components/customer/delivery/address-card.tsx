"use client";

import {
  House,
  Building2,
  MapPin,
  Phone,
  Pencil,
  Trash2,
  CheckCircle2,
  Circle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  formatCustomerAddress,
} from "./delivery-utils";

import type {
  AddressCardProps,
} from "./types";

export function AddressCard({
  address,
  isSelected = false,
  disabled = false,
  showActions = true,
  onSelect,
  onEdit,
  onDelete,
  onSetDefault,
  className,
}: AddressCardProps) {
  const Icon =
    address.type === "home"
      ? House
      : address.type === "office"
        ? Building2
        : MapPin;

  const unavailable =
    address.isServiceable === false;

  return (
    <article
      className={cn(
        "rounded-brand-lg border bg-white p-4",

        isSelected
          ? "border-burgundy ring-1 ring-burgundy"
          : "border-border",

        className
      )}
    >
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-burgundy" />

        <span className="font-semibold text-burgundy">
          {address.label}
        </span>

        {address.isDefault && (
          <span className="rounded-full bg-blush px-2 py-1 text-[10px] font-medium text-burgundy">
            Default
          </span>
        )}

        {onSelect && (
          <button
            type="button"
            disabled={disabled || unavailable}
            aria-label={`Select ${address.label} address`}
            aria-pressed={isSelected}
            onClick={() => onSelect(address)}
            className="ml-auto flex h-10 w-10 items-center justify-center rounded-full text-burgundy hover:bg-blush disabled:opacity-40"
          >
            {isSelected ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </button>
        )}
      </div>

      <div className="mt-3 space-y-2">
        <p className="font-medium text-text-primary">
          {address.recipientName}
        </p>

        <p className="break-words text-sm text-text-secondary">
          {formatCustomerAddress(address)}
        </p>

        <p className="flex items-center gap-2 text-xs text-text-muted">
          <Phone className="h-3.5 w-3.5" />

          {address.phone}
        </p>

        {unavailable && (
          <p className="rounded-brand-sm bg-warning-light p-2 text-xs text-warning">
            Delivery is unavailable at this address.
          </p>
        )}
      </div>

      {showActions &&
        (onEdit || onDelete || onSetDefault) && (
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border-light pt-3">
            {onEdit && (
              <button
                type="button"
                disabled={disabled}
                onClick={() => onEdit(address)}
                className="flex items-center gap-1 text-xs font-medium text-burgundy hover:underline disabled:opacity-40"
              >
                <Pencil className="h-3.5 w-3.5" />

                Edit
              </button>
            )}

            {onSetDefault &&
              !address.isDefault && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() =>
                    onSetDefault(address)
                  }
                  className="text-xs font-medium text-burgundy hover:underline disabled:opacity-40"
                >
                  Set as Default
                </button>
              )}

            {onDelete && (
              <button
                type="button"
                disabled={disabled}
                onClick={() => onDelete(address)}
                className="ml-auto flex items-center gap-1 text-xs font-medium text-danger hover:underline disabled:opacity-40"
              >
                <Trash2 className="h-3.5 w-3.5" />

                Delete
              </button>
            )}
          </div>
        )}
    </article>
  );
}