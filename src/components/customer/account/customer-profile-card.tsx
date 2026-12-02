"use client";

import {
  Pencil,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  CustomerAvatar,
} from "./customer-avatar";

import {
  getCustomerFullName,
  formatMembershipDate,
} from "./account-utils";

import type {
  CustomerProfileCardProps,
} from "./types";

export function CustomerProfileCard({
  customer,
  variant = "default",
  onEdit,
  className,
}: CustomerProfileCardProps) {
  const name =
    getCustomerFullName(customer);

  const isCompact =
    variant === "compact";

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-brand-lg",

        isCompact
          ? "border border-border bg-white p-4"
          : "bg-linear-to-br from-burgundy to-burgundy-dark p-6 text-white sm:p-8",

        className
      )}
    >
      {!isCompact && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-30 border-white/5"
        />
      )}

      <div className="relative flex flex-wrap items-center gap-4">
        <CustomerAvatar
          name={name}
          imageUrl={customer.avatarUrl}
          size={isCompact ? "lg" : "xl"}
          className={
            isCompact
              ? undefined
              : "ring-2 ring-gold"
          }
        />

        <div className="min-w-0 flex-1">
          {!isCompact && (
            <p className="mb-1 text-xs font-medium tracking-widest text-gold">
              WELCOME BACK
            </p>
          )}

          <h2
            className={cn(
              "break-words font-serif font-semibold",

              isCompact
                ? "text-lg text-burgundy"
                : "text-2xl text-white sm:text-3xl"
            )}
          >
            {name}
          </h2>

          <p
            className={cn(
              "mt-1 break-all text-xs",

              isCompact
                ? "text-text-muted"
                : "text-white/80"
            )}
          >
            {customer.email}
          </p>

          {!isCompact && (
            <p className="mt-3 flex items-center gap-2 text-xs text-white/80">
              <CalendarDays className="h-4 w-4 text-gold" />

              Member since{" "}
              {formatMembershipDate(
                customer.createdAt
              )}
            </p>
          )}

          {customer.isEmailVerified && (
            <p
              className={cn(
                "mt-2 flex items-center gap-1 text-xs",

                isCompact
                  ? "text-success"
                  : "text-gold-light"
              )}
            >
              <ShieldCheck className="h-4 w-4" />

              Verified email
            </p>
          )}
        </div>

        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className={cn(
              "inline-flex items-center gap-2 rounded-brand-md border px-3 py-2 text-xs font-medium",

              isCompact
                ? "border-border text-burgundy hover:bg-blush"
                : "border-white/30 text-white hover:bg-white/10"
            )}
          >
            <Pencil className="h-3.5 w-3.5" />

            Edit Profile
          </button>
        )}
      </div>
    </section>
  );
}