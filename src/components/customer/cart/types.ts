import type {
    CakeAvailability,
  } from "@/components/customer/cakes/types";
  
  export interface CartItemOption {
    label: string;
    value: string;
  }
  
  export interface CartItemData {
    id: string;
  
    productId: string;
  
    slug: string;
  
    name: string;
  
    imageUrl?: string;
  
    imageAlt?: string;
  
    category?: string;
  
    price: number;
  
    originalPrice?: number;
  
    quantity: number;
  
    stockQuantity?: number;
  
    minQuantity?: number;
  
    maxQuantity?: number;
  
    availability?: CakeAvailability;
  
    weight?: string;
  
    servings?: string;
  
    options?: CartItemOption[];
  
    customization?: string;
  
    isCustomCake?: boolean;
  }
  
  export interface CartItemProps {
    item: CartItemData;
  
    isSelected?: boolean;
  
    isUpdating?: boolean;
  
    isRemoving?: boolean;
  
    disabled?: boolean;
  
    showSelection?: boolean;
  
    showMoveToWishlist?: boolean;
  
    onQuantityChange: (
      id: string,
      quantity: number
    ) => void;
  
    onRemove: (id: string) => void;
  
    onSelect?: (
      id: string,
      selected: boolean
    ) => void;
  
    onMoveToWishlist?: (
      item: CartItemData
    ) => void;
  
    className?: string;
  }
  
  export interface CartItemListProps {
    items: CartItemData[];
  
    selectedIds?: string[];
  
    updatingIds?: string[];
  
    removingIds?: string[];
  
    isLoading?: boolean;
  
    disabled?: boolean;
  
    error?: string | null;
  
    showSelection?: boolean;
  
    showMoveToWishlist?: boolean;
  
    onQuantityChange: (
      id: string,
      quantity: number
    ) => void;
  
    onRemove: (id: string) => void;
  
    onSelect?: (
      id: string,
      selected: boolean
    ) => void;
  
    onMoveToWishlist?: (
      item: CartItemData
    ) => void;
  
    onRetry?: () => void;
  
    className?: string;
  }
  
  export interface CartSelectionProps {
    items: CartItemData[];
  
    selectedIds: string[];
  
    disabled?: boolean;
  
    isRemoving?: boolean;
  
    showRemoveSelected?: boolean;
  
    onSelectionChange: (
      ids: string[]
    ) => void;
  
    onRemoveSelected?: (
      ids: string[]
    ) => void;
  
    className?: string;
  }
  
  export interface MiniCartItemProps {
    item: CartItemData;
  
    isUpdating?: boolean;
  
    isRemoving?: boolean;
  
    disabled?: boolean;
  
    onQuantityChange: (
      id: string,
      quantity: number
    ) => void;
  
    onRemove: (id: string) => void;
  
    onNavigate?: () => void;
  
    className?: string;
  }
  
  export interface MiniCartDrawerProps {
    isOpen: boolean;
  
    items: CartItemData[];
  
    updatingIds?: string[];
  
    removingIds?: string[];
  
    isLoading?: boolean;
  
    disabled?: boolean;
  
    onClose: () => void;
  
    onQuantityChange: (
      id: string,
      quantity: number
    ) => void;
  
    onRemove: (id: string) => void;
  }