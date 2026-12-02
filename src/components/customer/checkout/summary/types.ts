import type {
    CartItemData,
  } from "@/components/customer/cart/types";
  
  export type FulfilmentMethod =
    | "delivery"
    | "pickup";
  
  export type OrderSummaryVariant =
    | "cart"
    | "checkout"
    | "compact";
  
  export interface AppliedCoupon {
    code: string;
  
    discountAmount: number;
  
    description?: string;
  }
  
  export interface OrderSummaryCharges {
    deliveryFee?: number;
  
    taxAmount?: number;
  
    additionalFee?: number;
  
    couponDiscount?: number;
  
    additionalDiscount?: number;
  }
  
  export interface OrderSummaryTotals {
    itemCount: number;
  
    totalQuantity: number;
  
    originalSubtotal: number;
  
    subtotal: number;
  
    productSavings: number;
  
    couponDiscount: number;
  
    additionalDiscount: number;
  
    totalDiscount: number;
  
    deliveryFee: number;
  
    taxAmount: number;
  
    additionalFee: number;
  
    totalSavings: number;
  
    total: number;
  }
  
  export interface OrderSummaryRowProps {
    label: string;
  
    amount?: number;
  
    value?: string;
  
    variant?:
      | "default"
      | "discount"
      | "total"
      | "muted";
  
    description?: string;
  
    showFree?: boolean;
  
    className?: string;
  }
  
  export interface CouponInputProps {
    value: string;
  
    appliedCoupon?: AppliedCoupon | null;
  
    error?: string | null;
  
    isApplying?: boolean;
  
    isRemoving?: boolean;
  
    disabled?: boolean;
  
    onChange: (value: string) => void;
  
    onApply: (code: string) => void;
  
    onRemove?: () => void;
  
    className?: string;
  }
  
  export interface OrderTotalsProps {
    totals: OrderSummaryTotals;
  
    showProductSavings?: boolean;
  
    showZeroDiscounts?: boolean;
  
    showDelivery?: boolean;
  
    showTax?: boolean;
  
    showTotalSavings?: boolean;
  
    deliveryPending?: boolean;
  
    className?: string;
  }
  
  export interface CheckoutItemProps {
    item: CartItemData;
  
    showImage?: boolean;
  
    showOptions?: boolean;
  
    className?: string;
  }
  
  export interface CheckoutItemListProps {
    items: CartItemData[];
  
    isLoading?: boolean;
  
    showImages?: boolean;
  
    showOptions?: boolean;
  
    collapsible?: boolean;
  
    defaultExpanded?: boolean;
  
    className?: string;
  }
  
  export interface OrderSummaryProps {
    items: CartItemData[];
  
    variant?: OrderSummaryVariant;
  
    title?: string;
  
    charges?: OrderSummaryCharges;
  
    fulfilmentMethod?: FulfilmentMethod;
  
    deliveryPending?: boolean;
  
    appliedCoupon?: AppliedCoupon | null;
  
    couponCode?: string;
  
    couponError?: string | null;
  
    isApplyingCoupon?: boolean;
  
    isRemovingCoupon?: boolean;
  
    isLoading?: boolean;
  
    isSubmitting?: boolean;
  
    disabled?: boolean;
  
    showItems?: boolean;
  
    showCoupon?: boolean;
  
    showAction?: boolean;
  
    showSecurityNote?: boolean;
  
    actionLabel?: string;
  
    onCouponChange?: (code: string) => void;
  
    onApplyCoupon?: (code: string) => void;
  
    onRemoveCoupon?: () => void;
  
    onProceed?: () => void;
  
    className?: string;
  }