"use client";

import Link from "next/link";

import {
  CakeSlice,
  FolderOpen,
  ShoppingBag,
  ClipboardList,
  Users,
  Boxes,
  CalendarDays,
  BookOpen,
  Truck,
  CreditCard,
  TicketPercent,
  Star,
  MessageSquare,
  ChartNoAxesCombined,
  FileText,
  ShieldCheck,
  Bell,
  SearchX,
  Plus,
  type LucideIcon,
} from "lucide-react";

import {
  EmptyState,
  type EmptyStateSize,
  type EmptyStateVariant,
} from "@/components/ui/empty-state";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* =========================================
   Types
========================================= */

export type AdminEmptyStateType =
  | "cakes"
  | "categories"
  | "orders"
  | "custom-requests"
  | "customers"
  | "inventory"
  | "production"
  | "recipes"
  | "delivery"
  | "payments"
  | "coupons"
  | "reviews"
  | "messages"
  | "reports"
  | "content"
  | "staff"
  | "notifications";

interface AdminStateConfig {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export interface AdminEmptyStateProps {
  type: AdminEmptyStateType;
  size?: EmptyStateSize;
  variant?: EmptyStateVariant;
  className?: string;
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  showAction?: boolean;
}

/* =========================================
   Empty State Configurations
========================================= */

const adminEmptyStates: Record<
  AdminEmptyStateType,
  AdminStateConfig
> = {
  cakes: {
    icon: CakeSlice,
    title: "No cakes found",
    description:
      "Start building your cake collection by adding your first cake.",
    actionLabel: "Add Cake",
    actionHref: "/admin/cakes/new",
  },

  categories: {
    icon: FolderOpen,
    title: "No categories found",
    description:
      "Create categories to organize your cake collection and help customers find their favourites.",
    actionLabel: "Add Category",
  },

  orders: {
    icon: ShoppingBag,
    title: "No orders yet",
    description:
      "Customer orders will appear here once they are placed.",
  },

  "custom-requests": {
    icon: ClipboardList,
    title: "No custom cake requests",
    description:
      "New custom cake requests from customers will appear here.",
  },

  customers: {
    icon: Users,
    title: "No customers found",
    description:
      "Customer profiles will appear here when customers register or place orders.",
  },

  inventory: {
    icon: Boxes,
    title: "No inventory items",
    description:
      "Add ingredients and stock items to start managing your bakery inventory.",
    actionLabel: "Add Inventory Item",
  },

  production: {
    icon: CalendarDays,
    title: "No production tasks",
    description:
      "Create production tasks to organize your bakery schedule and upcoming cake orders.",
    actionLabel: "Create Task",
  },

  recipes: {
    icon: BookOpen,
    title: "No recipes found",
    description:
      "Add your first recipe to manage ingredients, preparation steps and production costs.",
    actionLabel: "Add Recipe",
  },

  delivery: {
    icon: Truck,
    title: "No deliveries scheduled",
    description:
      "Upcoming customer deliveries and their tracking information will appear here.",
  },

  payments: {
    icon: CreditCard,
    title: "No payments found",
    description:
      "Customer payment transactions and their statuses will appear here.",
  },

  coupons: {
    icon: TicketPercent,
    title: "No coupons found",
    description:
      "Create promotional coupons and special discounts for your customers.",
    actionLabel: "Create Coupon",
  },

  reviews: {
    icon: Star,
    title: "No customer reviews",
    description:
      "Customer ratings and reviews will appear here when they are submitted.",
  },

  messages: {
    icon: MessageSquare,
    title: "No customer messages",
    description:
      "Customer enquiries and support conversations will appear here.",
  },

  reports: {
    icon: ChartNoAxesCombined,
    title: "No report data available",
    description:
      "There is not enough information for the selected reporting period. Try selecting a different date range.",
    actionLabel: "Change Date Range",
  },

  content: {
    icon: FileText,
    title: "No content found",
    description:
      "Create website content to keep your customer-facing pages fresh and up to date.",
    actionLabel: "Add Content",
  },

  staff: {
    icon: ShieldCheck,
    title: "No staff members found",
    description:
      "Invite staff members and assign roles to manage your bakery operations.",
    actionLabel: "Invite Staff",
  },

  notifications: {
    icon: Bell,
    title: "You're all caught up!",
    description:
      "There are no new admin notifications at the moment.",
  },
};

/* =========================================
   Reusable Admin Action Link
========================================= */

function AdminActionLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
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
      <Plus
        size={18}
        aria-hidden="true"
      />

      {label}
    </Link>
  );
}

/* =========================================
   Main Admin Empty State
========================================= */

export function AdminEmptyState({
  type,
  size = "md",
  variant = "card",
  className,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  showAction = true,
}: AdminEmptyStateProps) {
  const config = adminEmptyStates[type];

  const resolvedActionLabel =
    actionLabel ?? config.actionLabel;

  const resolvedActionHref =
    actionHref ?? config.actionHref;

  return (
    <EmptyState
      icon={config.icon}
      title={title ?? config.title}
      description={
        description ?? config.description
      }
      size={size}
      variant={variant}
      className={className}
      action={
        showAction && resolvedActionLabel ? (
          onAction ? (
            <Button onClick={onAction}>
              {type !== "reports" && (
                <Plus
                  size={18}
                  aria-hidden="true"
                />
              )}

              {resolvedActionLabel}
            </Button>
          ) : resolvedActionHref ? (
            <AdminActionLink
              href={resolvedActionHref}
              label={resolvedActionLabel}
            />
          ) : undefined
        ) : undefined
      }
    />
  );
}

/* =========================================
   No Admin Search Results
========================================= */

export interface AdminNoResultsProps {
  searchQuery?: string;
  onClearFilters?: () => void;
  size?: EmptyStateSize;
  variant?: EmptyStateVariant;
  className?: string;
}

export function AdminNoResults({
  searchQuery,
  onClearFilters,
  size = "md",
  variant = "card",
  className,
}: AdminNoResultsProps) {
  return (
    <EmptyState
      icon={SearchX}
      title="No matching results"
      description={
        searchQuery
          ? `No records match "${searchQuery}". Try another search or adjust your filters.`
          : "No records match your selected filters. Try adjusting your search criteria."
      }
      size={size}
      variant={variant}
      className={className}
      action={
        onClearFilters && (
          <Button
            variant="outline"
            onClick={onClearFilters}
          >
            Clear Filters
          </Button>
        )
      }
    />
  );
}