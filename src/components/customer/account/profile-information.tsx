"use client";

import {
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  Pencil,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import {
  Button,
} from "@/components/ui/button";

import {
  AccountSection,
} from "./account-section";

import {
  getCustomerFullName,
  formatMembershipDate,
} from "./account-utils";

import type {
  ProfileInformationProps,
} from "./types";

export function ProfileInformation({
  customer,
  onEdit,
  onVerifyEmail,
  className,
}: ProfileInformationProps) {
  const fields = [
    {
      label: "Full Name",
      value: getCustomerFullName(customer),
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: customer.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: customer.phone || "Not provided",
      icon: Phone,
    },
    {
      label: "Member Since",
      value: formatMembershipDate(
        customer.createdAt
      ),
      icon: CalendarDays,
    },
  ];

  return (
    <AccountSection
      title="Personal Information"
      description="View your personal account details."
      icon={UserRound}
      className={className}
      action={
        onEdit ? (
          <Button
            variant="outline"
            size="sm"
            onClick={onEdit}
          >
            <Pencil className="h-4 w-4" />

            Edit
          </Button>
        ) : undefined
      }
    >
      <dl className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <div
              key={field.label}
              className="flex items-start gap-3"
            >
              <Icon className="mt-1 h-4 w-4 shrink-0 text-burgundy" />

              <div className="min-w-0">
                <dt className="text-xs text-text-muted">
                  {field.label}
                </dt>

                <dd className="mt-1 break-words text-sm font-medium text-text-primary">
                  {field.value}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>

      <div className="mt-6 border-t border-border-light pt-4">
        {customer.isEmailVerified ? (
          <div className="flex items-center gap-2 rounded-brand-md bg-success-light p-3 text-xs font-medium text-success">
            <ShieldCheck className="h-4 w-4 shrink-0" />

            Your email address is verified.
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-brand-md bg-warning-light p-3">
            <div className="flex items-center gap-2 text-xs text-warning">
              <AlertCircle className="h-4 w-4 shrink-0" />

              Your email address is not verified.
            </div>

            {onVerifyEmail && (
              <Button
                size="sm"
                variant="outline"
                onClick={onVerifyEmail}
              >
                Verify Email
              </Button>
            )}
          </div>
        )}
      </div>
    </AccountSection>
  );
}