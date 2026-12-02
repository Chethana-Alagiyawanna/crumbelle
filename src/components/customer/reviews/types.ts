export type RatingValue = 1 | 2 | 3 | 4 | 5;

export type RatingSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl";

export type RatingDistribution = Record<
  RatingValue,
  number
>;

export interface CustomerReview {
  id: string;

  customerName: string;

  customerAvatar?: string;

  rating: number;

  title?: string;

  comment: string;

  createdAt: string;

  isVerifiedPurchase?: boolean;

  helpfulCount?: number;

  images?: string[];

  productName?: string;

  adminReply?: {
    message: string;
    createdAt: string;
  };
}

export interface StarRatingProps {
  rating: number;

  reviewCount?: number;

  size?: RatingSize;

  showValue?: boolean;

  showCount?: boolean;

  showEmptyLabel?: boolean;

  emptyLabel?: string;

  className?: string;
}

export interface RatingInputProps {
  value: number;

  onChange: (rating: RatingValue) => void;

  label?: string;

  name?: string;

  size?: RatingSize;

  disabled?: boolean;

  required?: boolean;

  error?: string;

  showLabel?: boolean;

  showDescription?: boolean;

  className?: string;
}

export interface RatingSummaryProps {
  averageRating: number;

  totalReviews: number;

  distribution: RatingDistribution;

  selectedRating?: RatingValue | null;

  onRatingSelect?: (
    rating: RatingValue | null
  ) => void;

  className?: string;
}

export interface ReviewCardProps {
  review: CustomerReview;

  isHelpful?: boolean;

  isHelpfulLoading?: boolean;

  showProductName?: boolean;

  showImages?: boolean;

  showAdminReply?: boolean;

  onHelpful?: (
    review: CustomerReview
  ) => void;

  onImageClick?: (
    imageUrl: string,
    review: CustomerReview
  ) => void;

  className?: string;
}

export interface ReviewListProps {
  reviews: CustomerReview[];

  helpfulIds?: string[];

  helpfulLoadingIds?: string[];

  isLoading?: boolean;

  skeletonCount?: number;

  error?: string | null;

  showProductName?: boolean;

  onRetry?: () => void;

  onHelpful?: (
    review: CustomerReview
  ) => void;

  onImageClick?: (
    imageUrl: string,
    review: CustomerReview
  ) => void;

  className?: string;
}