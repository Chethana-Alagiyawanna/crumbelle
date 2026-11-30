import Link from "next/link";

import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import {
  ArrowLeft,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Breadcrumb,
  type BreadcrumbProps,
} from "@/components/ui/breadcrumb";

/* =========================================
   Types
========================================= */

export type PageHeaderSize =
  | "sm"
  | "md"
  | "lg";

export type PageHeaderVariant =
  | "default"
  | "card"
  | "soft";

export interface PageHeaderProps
  extends Omit<
    HTMLAttributes<HTMLElement>,
    "title"
  > {
  title: string;
  description?: string;
  subtitle?: string;
  icon?: LucideIcon;
  badge?: ReactNode;
  actions?: ReactNode;
  breadcrumbs?: BreadcrumbProps;
  backHref?: string;
  backLabel?: string;
  size?: PageHeaderSize;
  variant?: PageHeaderVariant;
  align?: "left" | "center";
  showDivider?: boolean;
}

/* =========================================
   Component Styles
========================================= */

const sizeStyles = {
  sm: {
    title: "text-xl sm:text-2xl",
    description: "text-xs sm:text-sm",
    icon: "h-5 w-5",
    iconContainer: "h-10 w-10",
    padding: "p-4",
    gap: "gap-3",
  },

  md: {
    title: "text-2xl sm:text-3xl",
    description: "text-sm",
    icon: "h-6 w-6",
    iconContainer: "h-12 w-12",
    padding: "p-5 sm:p-6",
    gap: "gap-4",
  },

  lg: {
    title: "text-3xl sm:text-4xl lg:text-5xl",
    description: "text-sm sm:text-base",
    icon: "h-8 w-8",
    iconContainer: "h-16 w-16",
    padding: "p-6 sm:p-10",
    gap: "gap-5",
  },
};

const variantStyles = {
  default: "bg-transparent",

  card: cn(
    "rounded-brand-lg",
    "border border-border",
    "bg-white shadow-brand-sm"
  ),

  soft: cn(
    "rounded-brand-xl",
    "border border-gold/20",
    "bg-blush/40"
  ),
};

/* =========================================
   Main Page Header Component
========================================= */

export function PageHeader({
  title,
  description,
  subtitle,
  icon: Icon,
  badge,
  actions,
  breadcrumbs,
  backHref,
  backLabel = "Go Back",
  size = "md",
  variant = "default",
  align = "left",
  showDivider = false,
  className,
  ...props
}: PageHeaderProps) {
  const styles = sizeStyles[size];

  const isCentered = align === "center";

  return (
    <header
      {...props}
      className={cn(
        "flex w-full min-w-0 flex-col",
        styles.gap,
        variantStyles[variant],
        variant !== "default" &&
          styles.padding,
        isCentered && "items-center text-center",
        className
      )}
    >
      {/* Breadcrumb Navigation */}

      {breadcrumbs && (
        <Breadcrumb
          size="sm"
          align={align}
          {...breadcrumbs}
        />
      )}

      {/* Back Navigation */}

      {backHref && (
        <Link
          href={backHref}
          className={cn(
            "inline-flex w-fit items-center gap-2",
            "text-sm font-medium",
            "text-text-secondary",
            "transition-colors",
            "hover:text-burgundy"
          )}
        >
          <ArrowLeft
            size={16}
            aria-hidden="true"
          />

          {backLabel}
        </Link>
      )}

      {/* Main Header Content */}

      <div
        className={cn(
          "flex w-full min-w-0 gap-5",
          isCentered
            ? "flex-col items-center"
            : "flex-col sm:flex-row sm:items-center sm:justify-between"
        )}
      >
        {/* Heading Area */}

        <div
          className={cn(
            "flex min-w-0 flex-1 gap-4",
            isCentered
              ? "flex-col items-center"
              : "items-start"
          )}
        >
          {/* Header Icon */}

          {Icon && (
            <div
              className={cn(
                "flex shrink-0 items-center justify-center",
                "rounded-brand-lg",
                "border border-gold/20",
                "bg-blush/60 text-burgundy",
                styles.iconContainer
              )}
            >
              <Icon
                aria-hidden="true"
                strokeWidth={1.7}
                className={styles.icon}
              />
            </div>
          )}

          {/* Title and Description */}

          <div className="min-w-0">
            {subtitle && (
              <p
                className={cn(
                  "mb-2 text-xs font-semibold",
                  "uppercase tracking-[0.15em]",
                  "text-gold-dark"
                )}
              >
                {subtitle}
              </p>
            )}

            <div
              className={cn(
                "flex flex-wrap items-center gap-3",
                isCentered && "justify-center"
              )}
            >
              <h1
                className={cn(
                  "break-words font-semibold",
                  "leading-tight text-burgundy",
                  styles.title
                )}
              >
                {title}
              </h1>

              {badge}
            </div>

            {description && (
              <p
                className={cn(
                  "mt-2 max-w-3xl",
                  "break-words leading-relaxed",
                  "text-text-secondary",
                  styles.description
                )}
              >
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}

        {actions && (
          <div
            className={cn(
              "flex shrink-0 flex-wrap",
              "items-center gap-3",
              isCentered
                ? "justify-center"
                : "justify-start sm:justify-end"
            )}
          >
            {actions}
          </div>
        )}
      </div>

      {/* Optional Divider */}

      {showDivider && (
        <div
          aria-hidden="true"
          className="w-full border-t border-border"
        />
      )}
    </header>
  );
}