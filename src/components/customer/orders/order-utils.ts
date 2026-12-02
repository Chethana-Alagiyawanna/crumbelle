import type {
    OrderStatus,
    PaymentStatus,
    OrderStatusEvent,
    OrderTimelineStep,
    CustomerOrderItem,
  } from "./types";
  
  import type {
    FulfilmentMethod,
  } from "@/components/customer/delivery/types";
  
  export const ORDER_STATUS_LABELS:
    Record<OrderStatus, string> = {
      pending: "Pending Confirmation",
      confirmed: "Confirmed",
      preparing: "Preparing",
      ready: "Ready",
      "out-for-delivery": "Out for Delivery",
      delivered: "Delivered",
      collected: "Collected",
      cancelled: "Cancelled",
    };
  
  export const PAYMENT_STATUS_LABELS:
    Record<PaymentStatus, string> = {
      pending: "Payment Pending",
      paid: "Paid",
      "partially-paid": "Partially Paid",
      failed: "Payment Failed",
      refunded: "Refunded",
      "partially-refunded": "Partially Refunded",
    };
  
  export function getOrderStatusLabel(
    status: OrderStatus
  ): string {
    return ORDER_STATUS_LABELS[status];
  }
  
  export function getPaymentStatusLabel(
    status: PaymentStatus
  ): string {
    return PAYMENT_STATUS_LABELS[status];
  }
  
  export function isOrderCompleted(
    status: OrderStatus
  ): boolean {
    return (
      status === "delivered" ||
      status === "collected"
    );
  }
  
  export function isOrderActive(
    status: OrderStatus
  ): boolean {
    return (
      !isOrderCompleted(status) &&
      status !== "cancelled"
    );
  }
  
  export function calculateOrderItemTotal(
    item: CustomerOrderItem
  ): number {
    return Math.round(
      item.unitPrice * item.quantity * 100
    ) / 100;
  }
  
  export function getOrderItemCount(
    items: CustomerOrderItem[]
  ): number {
    return items.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }
  
  export function getOrderTimeline(
    status: OrderStatus,
    method: FulfilmentMethod,
    history: OrderStatusEvent[] = []
  ): OrderTimelineStep[] {
    const isPickup = method === "pickup";
  
    const steps: Omit<
      OrderTimelineStep,
      "state" | "timestamp"
    >[] = [
      {
        id: "pending",
        title: "Order Placed",
        description:
          "Your order has been received.",
      },
      {
        id: "confirmed",
        title: "Order Confirmed",
        description:
          "Your order has been accepted.",
      },
      {
        id: "preparing",
        title: "Preparing Your Cake",
        description:
          "Our bakers are preparing your order.",
      },
      {
        id: "ready",
        title: isPickup
          ? "Ready for Pickup"
          : "Ready for Delivery",
        description:
          "Your cake is ready and packaged.",
      },
    ];
  
    if (isPickup) {
      steps.push({
        id: "collected",
        title: "Order Collected",
        description:
          "Your order has been collected.",
      });
    } else {
      steps.push(
        {
          id: "out-for-delivery",
          title: "Out for Delivery",
          description:
            "Your cake is on its way.",
        },
        {
          id: "delivered",
          title: "Order Delivered",
          description:
            "Your order has been delivered.",
        }
      );
    }
  
    const currentIndex = steps.findIndex(
      (step) => step.id === status
    );
  
    const getLatestEvent = (
      eventStatus: OrderStatus
    ) =>
      history
        .filter(
          (event) =>
            event.status === eventStatus
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        )[0];
  
    if (status === "cancelled") {
      const completedSteps:
        OrderTimelineStep[] = steps
          .filter((step) =>
            history.some(
              (event) =>
                event.status === step.id
            )
          )
          .map((step) => ({
            ...step,
            state: "completed",
            timestamp:
              getLatestEvent(step.id)?.createdAt,
          }));
  
      return [
        ...completedSteps,
        {
          id: "cancelled",
          title: "Order Cancelled",
          description:
            "This order has been cancelled.",
          state: "current",
          timestamp:
            getLatestEvent("cancelled")?.createdAt,
        },
      ];
    }
  
    return steps.map((step, index) => ({
      ...step,
  
      state:
        index < currentIndex ||
        (
          index === currentIndex &&
          isOrderCompleted(status)
        )
          ? "completed"
          : index === currentIndex
            ? "current"
            : "upcoming",
  
      timestamp:
        getLatestEvent(step.id)?.createdAt,
    }));
  }