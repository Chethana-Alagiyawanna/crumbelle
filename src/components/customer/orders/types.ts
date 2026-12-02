import type {
    FulfilmentMethod,
  } from "@/components/customer/delivery/types";
  
  export type OrderStatus =
    | "pending"
    | "confirmed"
    | "preparing"
    | "ready"
    | "out-for-delivery"
    | "delivered"
    | "collected"
    | "cancelled";
  
  export type PaymentStatus =
    | "pending"
    | "paid"
    | "partially-paid"
    | "failed"
    | "refunded"
    | "partially-refunded";
  
  export type OrderBadgeSize =
    | "sm"
    | "md"
    | "lg";
  
  export interface CustomerOrderItem {
    id: string;
    productId?: string;
    slug?: string;
    name: string;
    imageUrl?: string;
    quantity: number;
    unitPrice: number;
    weight?: string;
    customization?: string;
  }
  
  export interface OrderStatusEvent {
    id: string;
    status: OrderStatus;
    createdAt: string;
    description?: string;
  }
  
  export interface CustomerOrder {
    id: string;
    orderNumber: string;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    fulfilmentMethod: FulfilmentMethod;
    createdAt: string;
    items: CustomerOrderItem[];
    subtotal: number;
    deliveryFee: number;
    discount: number;
    total: number;
    deliveryDate?: string;
    timeSlot?: string;
    deliveryAddress?: string;
    pickupLocation?: string;
    statusHistory?: OrderStatusEvent[];
    cancellationReason?: string;
    canCancel?: boolean;
    canReorder?: boolean;
    canDownloadInvoice?: boolean;
    canReview?: boolean;
  }
  
  export interface OrderTimelineStep {
    id: OrderStatus;
    title: string;
    description: string;
    state: "completed" | "current" | "upcoming";
    timestamp?: string;
  }
  
  export interface OrderStatusBadgeProps {
    status: OrderStatus;
    size?: OrderBadgeSize;
    showIcon?: boolean;
    className?: string;
  }
  
  export interface PaymentStatusBadgeProps {
    status: PaymentStatus;
    size?: OrderBadgeSize;
    className?: string;
  }
  
  export interface OrderItemProps {
    item: CustomerOrderItem;
    showImage?: boolean;
    showCustomization?: boolean;
    className?: string;
  }
  
  export interface OrderActionHandlers {
    onViewDetails?: (order: CustomerOrder) => void;
    onTrackOrder?: (order: CustomerOrder) => void;
    onCancelOrder?: (order: CustomerOrder) => void;
    onReorder?: (order: CustomerOrder) => void;
    onDownloadInvoice?: (order: CustomerOrder) => void;
    onReview?: (order: CustomerOrder) => void;
  }
  
  export interface OrderActionsProps
    extends OrderActionHandlers {
    order: CustomerOrder;
    disabled?: boolean;
    loadingAction?: string;
    className?: string;
  }
  
  export interface OrderCardProps
    extends OrderActionHandlers {
    order: CustomerOrder;
    maxVisibleItems?: number;
    showActions?: boolean;
    className?: string;
  }
  
  export interface OrderListProps
    extends OrderActionHandlers {
    orders: CustomerOrder[];
    isLoading?: boolean;
    skeletonCount?: number;
    error?: string;
    onRetry?: () => void;
    onShop?: () => void;
    className?: string;
  }
  
  export interface OrderTimelineProps {
    status: OrderStatus;
    fulfilmentMethod: FulfilmentMethod;
    history?: OrderStatusEvent[];
    cancellationReason?: string;
    className?: string;
  }
  
  export interface OrderTrackingCardProps {
    order: CustomerOrder;
    onRefresh?: () => void;
    isRefreshing?: boolean;
    onContactSupport?: () => void;
    className?: string;
  }
  
  export interface OrderConfirmationProps {
    order: CustomerOrder;
    onViewOrder?: () => void;
    onTrackOrder?: () => void;
    onContinueShopping?: () => void;
    className?: string;
  }