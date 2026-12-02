/* =========================================
   Cake Product Types
========================================= */

export type CakeAvailability =
  | "in-stock"
  | "low-stock"
  | "out-of-stock"
  | "unavailable";

export type CakeCardVariant =
  | "default"
  | "compact"
  | "horizontal";

export type CakeCardBadge =
  | "bestseller"
  | "new"
  | "featured"
  | "limited";

/* =========================================
   Cake Product
========================================= */

export interface CakeProduct {
  id: string;

  slug: string;

  name: string;

  category?: string;

  description?: string;

  imageUrl?: string;

  imageAlt?: string;

  price: number;

  originalPrice?: number;

  rating?: number;

  reviewCount?: number;

  availability?: CakeAvailability;

  stockQuantity?: number;

  weight?: string;

  servings?: string;

  badge?: CakeCardBadge;

  customBadge?: string;

  isCustomizable?: boolean;
}

/* =========================================
   Cake Card Props
========================================= */

export interface CakeCardProps {
  cake: CakeProduct;

  variant?: CakeCardVariant;

  isWishlisted?: boolean;

  isAddingToCart?: boolean;

  isWishlistLoading?: boolean;

  disabled?: boolean;

  showCategory?: boolean;

  showDescription?: boolean;

  showRating?: boolean;

  showBadge?: boolean;

  showDiscount?: boolean;

  showWishlist?: boolean;

  showQuickView?: boolean;

  showAddToCart?: boolean;

  showAvailability?: boolean;

  showDetails?: boolean;

  onAddToCart?: (cake: CakeProduct) => void;

  onToggleWishlist?: (cake: CakeProduct) => void;

  onQuickView?: (cake: CakeProduct) => void;

  className?: string;
}

/* =========================================
   Cake Grid Types
========================================= */

export type CakeGridColumns =
  | 2
  | 3
  | 4
  | 5
  | 6;

export type CakeGridLayout =
  | "grid"
  | "list";

export type CakeGridGap =
  | "sm"
  | "md"
  | "lg";

/* =========================================
   Cake Grid Props
========================================= */

export interface CakeGridProps {
  cakes: CakeProduct[];

  columns?: CakeGridColumns;

  mobileColumns?: 1 | 2;

  layout?: CakeGridLayout;

  gap?: CakeGridGap;

  cardVariant?: CakeCardVariant;

  cardProps?: Partial<
    Omit<
      CakeCardProps,
      | "cake"
      | "variant"
      | "isWishlisted"
      | "isAddingToCart"
      | "isWishlistLoading"
    >
  >;

  isLoading?: boolean;

  skeletonCount?: number;

  error?: string | null;

  isRetrying?: boolean;

  wishlistedIds?: string[];

  addingToCartIds?: string[];

  wishlistLoadingIds?: string[];

  showResultCount?: boolean;

  showEmptyState?: boolean;

  emptyTitle?: string;

  emptyDescription?: string;

  emptyActionLabel?: string;

  onEmptyAction?: () => void;

  onRetry?: () => void;

  onAddToCart?: (
    cake: CakeProduct
  ) => void;

  onToggleWishlist?: (
    cake: CakeProduct
  ) => void;

  onQuickView?: (
    cake: CakeProduct
  ) => void;

  className?: string;

  gridClassName?: string;
}