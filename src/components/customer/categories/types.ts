/* =========================================
   Category Types
========================================= */

export type CategoryCardVariant =
  | "default"
  | "circle"
  | "overlay"
  | "compact";

export type CategoryGridColumns =
  | 2
  | 3
  | 4
  | 5
  | 6;

/* =========================================
   Cake Category
========================================= */

export interface CakeCategory {
  id: string;

  slug: string;

  name: string;

  description?: string;

  imageUrl?: string;

  imageAlt?: string;

  cakeCount?: number;

  href?: string;

  isFeatured?: boolean;

  isActive?: boolean;
}

/* =========================================
   Category Card Props
========================================= */

export interface CategoryCardProps {
  category: CakeCategory;

  variant?: CategoryCardVariant;

  showDescription?: boolean;

  showCakeCount?: boolean;

  showExploreLink?: boolean;

  showFeaturedBadge?: boolean;

  isSelected?: boolean;

  disabled?: boolean;

  onSelect?: (
    category: CakeCategory
  ) => void;

  className?: string;
}

/* =========================================
   Category Grid Props
========================================= */

export interface CategoryGridProps {
  categories: CakeCategory[];

  columns?: CategoryGridColumns;

  mobileColumns?: 1 | 2;

  variant?: CategoryCardVariant;

  cardProps?: Partial<
    Omit<
      CategoryCardProps,
      "category" | "variant" | "isSelected"
    >
  >;

  selectedId?: string | null;

  isLoading?: boolean;

  skeletonCount?: number;

  showEmptyState?: boolean;

  emptyTitle?: string;

  emptyDescription?: string;

  onSelect?: (
    category: CakeCategory
  ) => void;

  className?: string;

  gridClassName?: string;
}