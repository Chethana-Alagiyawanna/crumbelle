import {
    ShoppingBag,
    CheckCircle2,
    CakeSlice,
    Package,
    Truck,
    PartyPopper,
    Store,
    XCircle,
    Check,
  } from "lucide-react";
  
  import type {
    LucideIcon,
  } from "lucide-react";
  
  import {
    cn,
    formatDateTime,
  } from "@/lib/utils";
  
  import {
    getOrderTimeline,
  } from "./order-utils";
  
  import type {
    OrderStatus,
    OrderTimelineProps,
  } from "./types";
  
  const statusIcons:
    Record<OrderStatus, LucideIcon> = {
      pending: ShoppingBag,
      confirmed: CheckCircle2,
      preparing: CakeSlice,
      ready: Package,
      "out-for-delivery": Truck,
      delivered: PartyPopper,
      collected: Store,
      cancelled: XCircle,
    };
  
  export function OrderTimeline({
    status,
    fulfilmentMethod,
    history = [],
    cancellationReason,
    className,
  }: OrderTimelineProps) {
    const steps = getOrderTimeline(
      status,
      fulfilmentMethod,
      history
    );
  
    return (
      <div className={className}>
        <ol aria-label="Order progress">
          {steps.map((step, index) => {
            const completed =
              step.state === "completed";
  
            const current =
              step.state === "current";
  
            const cancelled =
              step.id === "cancelled";
  
            const Icon = completed
              ? Check
              : statusIcons[step.id];
  
            return (
              <li
                key={step.id}
                aria-current={
                  current
                    ? "step"
                    : undefined
                }
                className="relative flex gap-4 pb-7 last:pb-0"
              >
                {index < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-5 top-10 h-[calc(100%-40px)] w-0.5",
  
                      completed
                        ? "bg-burgundy"
                        : "bg-border"
                    )}
                  />
                )}
  
                <div
                  className={cn(
                    "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
  
                    cancelled
                      ? "bg-danger-light text-danger"
                      : completed
                        ? "bg-burgundy text-white"
                        : current
                          ? "bg-blush text-burgundy ring-2 ring-burgundy"
                          : "bg-surface-muted text-text-muted"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
  
                <div className="min-w-0 flex-1 pt-1">
                  <h3
                    className={cn(
                      "text-sm font-semibold",
  
                      cancelled
                        ? "text-danger"
                        : completed || current
                          ? "text-burgundy"
                          : "text-text-muted"
                    )}
                  >
                    {step.title}
                  </h3>
  
                  <p className="mt-1 text-xs text-text-muted">
                    {step.description}
                  </p>
  
                  {step.timestamp && (
                    <p className="mt-2 text-xs text-text-secondary">
                      {formatDateTime(
                        step.timestamp
                      )}
                    </p>
                  )}
  
                  {current && !cancelled && (
                    <span className="mt-2 inline-flex rounded-full bg-warning-light px-2 py-1 text-[10px] font-medium text-warning">
                      In Progress
                    </span>
                  )}
  
                  {cancelled &&
                    cancellationReason && (
                      <p className="mt-2 break-words text-xs text-danger">
                        {cancellationReason}
                      </p>
                    )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }