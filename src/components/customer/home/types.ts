import type { LucideIcon } from "lucide-react";

import type {
  CakeGridProps,
} from "@/components/customer/cakes/types";

export interface HomepageAction {
  label: string;
  href: string;
}

export interface HeroBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  primaryAction?: HomepageAction;
  secondaryAction?: HomepageAction;
  alignment?: "left" | "center" | "right";
  variant?: "split" | "overlay";
  className?: string;
}

export interface FeaturedProductsProps
  extends CakeGridProps {
  title: string;
  eyebrow?: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export interface ServiceBenefit {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ServiceBenefitsProps {
  benefits?: ServiceBenefit[];
  variant?: "default" | "compact";
  className?: string;
}

export interface CustomerTestimonial {
  id: string;
  customerName: string;
  avatarUrl?: string;
  rating: number;
  comment: string;
  occasion?: string;
  isVerifiedPurchase?: boolean;
}

export interface TestimonialCardProps {
  testimonial: CustomerTestimonial;
  className?: string;
}

export interface TestimonialSectionProps {
  testimonials: CustomerTestimonial[];
  title?: string;
  description?: string;
  className?: string;
}

export interface NewsletterSectionProps {
  title?: string;
  description?: string;
  isSubmitting?: boolean;
  error?: string;
  successMessage?: string;
  requireConsent?: boolean;
  onSubscribe: (
    email: string,
    consent: boolean
  ) => void;
  className?: string;
}

export interface CallToActionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  primaryAction?: HomepageAction;
  secondaryAction?: HomepageAction;
  variant?: "burgundy" | "ivory" | "blush" | "gold";
  className?: string;
}