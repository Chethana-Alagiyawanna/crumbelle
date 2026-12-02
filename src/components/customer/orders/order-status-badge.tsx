import {
    Clock,
    CheckCircle2,
    CakeSlice,
    Package,
    Truck,
    CheckCheck,
    XCircle,
  } from "lucide-react";
  
  import type {
    LucideIcon,
  } from "lucide-react";
  
  import { cn } from "@/lib/utils";
  
  import {
    getOrderStatusLabel,
  } from "./order-utils";
  
  import type {
    OrderStatus,
    OrderStatusBadgeProps,
  } from "./types";
  
  const statusConfig: Record<
    OrderStatus,
    {
      icon: LucideIcon;
      className: string;
    }
  > = {
    pending: {
      icon: Clock,
      className:
        "bg-warning-light text-warning",
    },
    confirmed: {
      icon: CheckCircle2,
      className:
        "bg-info-light text-info",
    },
    preparing: {
      icon: CakeSlice,
      className:
        "bg-blush text-burgundy",
    },
    ready: {
      icon: Package,
      className:
        "bg-success-light text-success",
    },
    "out-for-delivery": {
      icon: Truck,
      className:
        "bg-info-light text-info",
    },
    delivered: {
      icon: CheckCheck,
      className:
        "bg-success-light text-success",
    },
    collected: {
      icon: CheckCircle2,
      className:
        "bg-success-light text-success",
    },
    cancelled: {
      icon: XCircle,
      className:
        "bg-danger-light text-danger",
    },
  };
  
  const sizeClasses = {
    sm: "px-2 py-1 text-[10px]",
    md: "px-2.5 py-1.5 text-xs",
    lg: "px-3 py-2 text-sm",
  };
  
  export function OrderStatusBadge({
    status,
    size = "md",
    showIcon = true,
    className,
  }: OrderStatusBadgeProps) {
    const config = statusConfig[status];
    const Icon = config.icon;
  
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full font-medium",
          sizeClasses[size],
          config.className,
          className
        )}
      >
        {showIcon && (
          <Icon
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0"
          />
        )}
  
        {getOrderStatusLabel(status)}
      </span>
    );
  }