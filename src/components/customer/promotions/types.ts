export type PromotionTheme =
  | "burgundy"
  | "gold"
  | "blush"
  | "ivory";

export interface Promotion {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  badge?: string;
  couponCode?: string;
  actionLabel?: string;
  href?: string;
  startsAt?: string;
  endsAt?: string;
  isActive?: boolean;
  theme?: PromotionTheme;
}

export interface PromotionalBannerProps {
  promotion: Promotion;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

export interface PromotionCardProps {
  promotion: Promotion;
  variant?: "default" | "horizontal";
  showCoupon?: boolean;
  showExpiry?: boolean;
  className?: string;
}

export interface PromotionGridProps {
  promotions: Promotion[];
  columns?: 2 | 3 | 4;
  variant?: "default" | "horizontal";
  showCoupon?: boolean;
  showExpiry?: boolean;
  activeOnly?: boolean;
  className?: string;
}