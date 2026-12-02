import { cn } from "@/lib/utils";

import {
  getPaymentStatusLabel,
} from "./order-utils";

import type {
  PaymentStatus,
  PaymentStatusBadgeProps,
} from "./types";

const statusClasses:
  Record<PaymentStatus, string> = {
    pending:
      "bg-warning-light text-warning",

    paid:
      "bg-success-light text-success",

    "partially-paid":
      "bg-info-light text-info",

    failed:
      "bg-danger-light text-danger",

    refunded:
      "bg-surface-muted text-text-secondary",

    "partially-refunded":
      "bg-surface-muted text-text-secondary",
  };

const sizeClasses = {
  sm: "px-2 py-1 text-[10px]",
  md: "px-2.5 py-1.5 text-xs",
  lg: "px-3 py-2 text-sm",
};

export function PaymentStatusBadge({
  status,
  size = "md",
  className,
}: PaymentStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        sizeClasses[size],
        statusClasses[status],
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />

      {getPaymentStatusLabel(status)}
    </span>
  );
}