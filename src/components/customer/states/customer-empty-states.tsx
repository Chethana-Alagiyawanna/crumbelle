"use client";

import Link from "next/link";

import {
  ShoppingBag,
  Heart,
  Package,
  SearchX,
  Bell,
  Star,
  MapPin,
  CreditCard,
  CakeSlice,
  MessageSquare,
  ArrowRight,
  Plus,
} from "lucide-react";

import {
  EmptyState,
  type EmptyStateSize,
  type EmptyStateVariant,
} from "@/components/ui/empty-state";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CustomerStateProps {
  size?: EmptyStateSize;
  variant?: EmptyStateVariant;
  className?: string;
}

interface CustomerActionLinkProps {
  href: string;
  label: string;
  showArrow?: boolean;
}

function CustomerActionLink({
  href,
  label,
  showArrow = true,
}: CustomerActionLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center",
        "justify-center gap-2",
        "rounded-brand-md",
        "bg-burgundy px-5 py-3",
        "text-sm font-medium text-white",
        "transition-colors",
        "hover:bg-burgundy-dark"
      )}
    >
      {label}

      {showArrow && (
        <ArrowRight
          size={17}
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

/* =========================================
   01. Empty Shopping Cart
========================================= */

export function EmptyCart({
  size = "lg",
  ...props
}: CustomerStateProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={ShoppingBag}
      title="Your cart is empty"
      description="Something sweet is waiting for you. Explore our handcrafted cake collection and add your favourites to your cart."
      action={
        <CustomerActionLink
          href="/shop"
          label="Explore Cakes"
        />
      }
    />
  );
}

/* =========================================
   02. Empty Wishlist
========================================= */

export function EmptyWishlist({
  size = "lg",
  ...props
}: CustomerStateProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={Heart}
      title="Your wishlist is empty"
      description="Found something you love? Save your favourite cakes here and come back to them whenever you like."
      action={
        <CustomerActionLink
          href="/shop"
          label="Browse Cakes"
        />
      }
    />
  );
}

/* =========================================
   03. Empty Orders
========================================= */

interface EmptyOrdersProps
  extends CustomerStateProps {
  onShop?: () => void;
}

export function EmptyOrders({
  size = "md",
  onShop,
  ...props
}: EmptyOrdersProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={Package}
      title="No orders yet"
      description="Your sweet moments start here. Once you place an order, you can view its details and track its progress."
      action={
        onShop ? (
          <Button onClick={onShop}>
            Start Shopping

            <ArrowRight
              size={17}
              aria-hidden="true"
            />
          </Button>
        ) : (
          <CustomerActionLink
            href="/shop"
            label="Start Shopping"
          />
        )
      }
    />
  );
}

/* =========================================
   04. No Search Results
========================================= */

interface NoSearchResultsProps
  extends CustomerStateProps {
  searchQuery?: string;
  onClearFilters?: () => void;
}

export function NoSearchResults({
  searchQuery,
  onClearFilters,
  size = "md",
  ...props
}: NoSearchResultsProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={SearchX}
      title="No results found"
      description={
        searchQuery
          ? `We couldn't find any cakes matching "${searchQuery}". Try another search or adjust your filters.`
          : "We couldn't find any cakes matching your selected filters. Try adjusting your preferences."
      }
      action={
        onClearFilters ? (
          <Button onClick={onClearFilters}>
            Clear Filters
          </Button>
        ) : (
          <CustomerActionLink
            href="/shop"
            label="Browse All Cakes"
          />
        )
      }
    />
  );
}

/* =========================================
   05. Empty Notifications
========================================= */

export function EmptyNotifications({
  size = "md",
  ...props
}: CustomerStateProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={Bell}
      title="You're all caught up!"
      description="You have no notifications at the moment. Order updates, special offers and important messages will appear here."
    />
  );
}

/* =========================================
   06. Empty Reviews
========================================= */

interface EmptyReviewsProps
  extends CustomerStateProps {
  onWriteReview?: () => void;
}

export function EmptyReviews({
  onWriteReview,
  size = "sm",
  ...props
}: EmptyReviewsProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={Star}
      title="No reviews yet"
      description="Be the first to share your experience with this cake."
      action={
        onWriteReview && (
          <Button
            variant="outline"
            onClick={onWriteReview}
          >
            <Star
              size={16}
              aria-hidden="true"
            />
            Write a Review
          </Button>
        )
      }
    />
  );
}

/* =========================================
   07. Empty Saved Addresses
========================================= */

interface EmptyAddressesProps
  extends CustomerStateProps {
  onAddAddress?: () => void;
}

export function EmptyAddresses({
  onAddAddress,
  size = "md",
  ...props
}: EmptyAddressesProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={MapPin}
      title="No saved addresses"
      description="Add a delivery address to make your future cake orders easier and faster."
      action={
        onAddAddress && (
          <Button onClick={onAddAddress}>
            <Plus
              size={18}
              aria-hidden="true"
            />
            Add Address
          </Button>
        )
      }
    />
  );
}

/* =========================================
   08. Empty Payment Methods
========================================= */

interface EmptyPaymentMethodsProps
  extends CustomerStateProps {
  onAddPaymentMethod?: () => void;
}

export function EmptyPaymentMethods({
  onAddPaymentMethod,
  size = "md",
  ...props
}: EmptyPaymentMethodsProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={CreditCard}
      title="No saved payment methods"
      description="Your saved payment methods will appear here when this feature is available."
      action={
        onAddPaymentMethod && (
          <Button onClick={onAddPaymentMethod}>
            <Plus
              size={18}
              aria-hidden="true"
            />
            Add Payment Method
          </Button>
        )
      }
    />
  );
}

/* =========================================
   09. Empty Custom Cake Requests
========================================= */

export function EmptyCustomCakeRequests({
  size = "md",
  ...props
}: CustomerStateProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={CakeSlice}
      title="No custom cake requests"
      description="Have a special celebration coming up? Let us create a unique cake inspired by your imagination."
      action={
        <CustomerActionLink
          href="/custom-cake"
          label="Design Your Cake"
        />
      }
    />
  );
}

/* =========================================
   10. Empty Customer Messages
========================================= */

export function EmptyMessages({
  size = "md",
  ...props
}: CustomerStateProps) {
  return (
    <EmptyState
      {...props}
      size={size}
      icon={MessageSquare}
      title="No messages yet"
      description="Your conversations with our customer support team will appear here."
      action={
        <CustomerActionLink
          href="/contact"
          label="Contact Us"
        />
      }
    />
  );
}