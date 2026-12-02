"use client";

import {
  MapPin,
  Plus,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Button,
} from "@/components/ui/button";

import {
  Skeleton,
} from "@/components/ui/skeleton";

import {
  EmptyState,
} from "@/components/ui/empty-state";

import {
  AddressCard,
} from "./address-card";

import type {
  AddressListProps,
} from "./types";

export function AddressList({
  addresses,
  selectedId,
  isLoading = false,
  disabled = false,
  showActions = true,
  onSelect,
  onAddAddress,
  onEdit,
  onDelete,
  onSetDefault,
  className,
}: AddressListProps) {
  return (
    <section
      aria-label="Saved addresses"
      aria-busy={isLoading}
      className={cn(
        "space-y-4",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-lg font-semibold text-burgundy">
          Saved Addresses
        </h2>

        {onAddAddress && (
          <Button
            variant="outline"
            size="sm"
            disabled={disabled || isLoading}
            onClick={onAddAddress}
          >
            <Plus className="h-4 w-4" />

            Add Address
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from(
            { length: 2 },
            (_, index) => (
              <div
                key={index}
                className="space-y-3 rounded-brand-lg border border-border bg-white p-4"
              >
                <Skeleton
                  variant="text"
                  className="h-5 w-24"
                />

                <Skeleton
                  variant="text"
                  className="h-4 w-3/4"
                />

                <Skeleton
                  variant="text"
                  className="h-4 w-full"
                />

                <Skeleton
                  variant="text"
                  className="h-4 w-1/2"
                />
              </div>
            )
          )}
        </div>
      ) : addresses.length === 0 ? (
        <EmptyState
          title="No saved addresses"
          description="Add an address to make your checkout experience easier."
          icon={MapPin}
          action={
            onAddAddress ? (
              <Button
                disabled={disabled}
                onClick={onAddAddress}
              >
                Add Your First Address
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              isSelected={
                selectedId === address.id
              }
              disabled={disabled}
              showActions={showActions}
              onSelect={onSelect}
              onEdit={onEdit}
              onDelete={onDelete}
              onSetDefault={onSetDefault}
            />
          ))}
        </div>
      )}
    </section>
  );
}