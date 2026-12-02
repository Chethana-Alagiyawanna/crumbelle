"use client";

import {
  Eye,
  Truck,
  RotateCcw,
  Download,
  Star,
  XCircle,
} from "lucide-react";

import type {
  LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Button,
} from "@/components/ui/button";

import {
  isOrderActive,
  isOrderCompleted,
} from "./order-utils";

import type {
  OrderActionsProps,
  CustomerOrder,
} from "./types";

interface ActionItem {
  id: string;
  label: string;
  icon: LucideIcon;
  variant:
    | "primary"
    | "outline"
    | "danger";
  handler: (
    order: CustomerOrder
  ) => void;
}

export function OrderActions({
  order,
  disabled = false,
  loadingAction,
  onViewDetails,
  onTrackOrder,
  onCancelOrder,
  onReorder,
  onDownloadInvoice,
  onReview,
  className,
}: OrderActionsProps) {
  const actions: ActionItem[] = [];

  if (onViewDetails) {
    actions.push({
      id: "details",
      label: "View Details",
      icon: Eye,
      variant: "outline",
      handler: onViewDetails,
    });
  }

  if (
    isOrderActive(order.status) &&
    onTrackOrder
  ) {
    actions.push({
      id: "track",
      label: "Track Order",
      icon: Truck,
      variant: "primary",
      handler: onTrackOrder,
    });
  }

  if (
    order.canReorder &&
    onReorder
  ) {
    actions.push({
      id: "reorder",
      label: "Order Again",
      icon: RotateCcw,
      variant: "primary",
      handler: onReorder,
    });
  }

  if (
    order.canDownloadInvoice &&
    onDownloadInvoice
  ) {
    actions.push({
      id: "invoice",
      label: "Invoice",
      icon: Download,
      variant: "outline",
      handler: onDownloadInvoice,
    });
  }

  if (
    isOrderCompleted(order.status) &&
    order.canReview &&
    onReview
  ) {
    actions.push({
      id: "review",
      label: "Write Review",
      icon: Star,
      variant: "outline",
      handler: onReview,
    });
  }

  if (
    isOrderActive(order.status) &&
    order.canCancel &&
    onCancelOrder
  ) {
    actions.push({
      id: "cancel",
      label: "Cancel Order",
      icon: XCircle,
      variant: "danger",
      handler: onCancelOrder,
    });
  }

  if (actions.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2",
        className
      )}
    >
      {actions.map((action) => {
        const Icon = action.icon;

        return (
          <Button
            key={action.id}
            size="sm"
            variant={action.variant}
            disabled={
              disabled ||
              Boolean(loadingAction)
            }
            isLoading={
              loadingAction === action.id
            }
            onClick={() =>
              action.handler(order)
            }
          >
            <Icon className="h-4 w-4" />

            {action.label}
          </Button>
        );
      })}
    </div>
  );
}