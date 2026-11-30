import Link from "next/link";

import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import {
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

/* =========================================
   Types
========================================= */

export type SectionHeaderSize =
  | "sm"
  | "md"
  | "lg";

export type SectionHeaderVariant =
  | "default"
  | "card"
  | "soft";

export interface SectionHeaderProps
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
  actionHref?: string;
  actionLabel?: string;
  showActionIcon?: boolean;
  size?: SectionHeaderSize;
  variant?: SectionHeaderVariant;
  align?: "left" | "center";
  headingLevel?: "h2" | "h3" | "h4";
  showDivider?: boolean;
  decorativeLine?: boolean;
}

/* =========================================
   Component Styles
========================================= */

const sizeStyles = {
  sm: {
    title: "text-base sm:text-lg",
    description: "text-xs",
    icon: "h-4 w-4",
    iconContainer: "h-8 w-8",
    padding: "p-3 sm:p-4",
    gap: "gap-2",
  },

  md: {
    title: "text-xl sm:text-2xl",
    description: "text-sm",
    icon: "h-5 w-5",
    iconContainer: "h-10 w-10",
    padding: "p-4 sm:p-5",
    gap: "gap-3",
  },

  lg: {
    title: "text-2xl sm:text-3xl lg:text-4xl",
    description: "text-sm sm:text-base",
    icon: "h-6 w-6",
    iconContainer: "h-12 w-12",
    padding: "p-5 sm:p-6",
    gap: "gap-4",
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
    "rounded-brand-lg",
    "border border-gold/20",
    "bg-blush/30"
  ),
};

/* =========================================
   Main Section Header Component
========================================= */

export function SectionHeader({
  title,
  description,
  subtitle,
  icon: Icon,
  badge,
  actions,
  actionHref,
  actionLabel = "View All",
  showActionIcon = true,
  size = "md",
  variant = "default",
  align = "left",
  headingLevel = "h2",
  showDivider = false,
  decorativeLine = false,
  className,
  ...props
}: SectionHeaderProps) {
  const styles = sizeStyles[size];

  const Heading = headingLevel;

  const isCentered = align === "center";

  const hasActions =
    Boolean(actions) || Boolean(actionHref);

  return (
    <header
      {...props}
      className={cn(
        "flex w-full min-w-0 flex-col",
        styles.gap,
        variantStyles[variant],
        variant !== "default" &&
          styles.padding,
        isCentered &&
          "items-center text-center",
        className
      )}
    >
      {/* Main Header Content */}

      <div
        className={cn(
          "flex w-full min-w-0 flex-col gap-4",
          isCentered
            ? "items-center"
            : "sm:flex-row sm:items-center sm:justify-between"
        )}
      >
        {/* Heading Area */}

        <div
          className={cn(
            "flex min-w-0 flex-1 gap-3",
            isCentered
              ? "flex-col items-center"
              : "items-start"
          )}
        >
          {/* Section Icon */}

          {Icon && (
            <div
              className={cn(
                "flex shrink-0 items-center justify-center",
                "rounded-brand-md",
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
                "flex flex-wrap items-center gap-2",
                isCentered && "justify-center"
              )}
            >
              <Heading
                className={cn(
                  "break-words font-semibold",
                  "leading-tight text-burgundy",
                  styles.title
                )}
              >
                {title}
              </Heading>

              {badge}
            </div>

            {description && (
              <p
                className={cn(
                  "mt-1.5 max-w-2xl",
                  "break-words leading-relaxed",
                  "text-text-secondary",
                  styles.description
                )}
              >
                {description}
              </p>
            )}

            {/* Decorative Gold Line */}

            {decorativeLine && (
              <div
                aria-hidden="true"
                className={cn(
                  "mt-4 h-0.5 w-14",
                  "rounded-full bg-gold",
                  isCentered && "mx-auto"
                )}
              />
            )}
          </div>
        </div>

        {/* Section Actions */}

        {hasActions && (
          <div
            className={cn(
              "flex max-w-full flex-wrap",
              "items-center gap-3",
              isCentered
                ? "justify-center"
                : "justify-start sm:justify-end"
            )}
          >
            {actions}

            {actionHref && (
              <Link
                href={actionHref}
                className={cn(
                  "group inline-flex items-center gap-2",
                  "text-sm font-semibold",
                  "text-burgundy",
                  "transition-colors",
                  "hover:text-burgundy-dark",
                  "hover:underline underline-offset-4"
                )}
              >
                {actionLabel}

                {showActionIcon && (
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 transition-transform",
                      "group-hover:translate-x-1",
                      "motion-reduce:transform-none"
                    )}
                  />
                )}
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Optional Bottom Divider */}

      {showDivider && (
        <div
          aria-hidden="true"
          className="w-full border-t border-border"
        />
      )}
    </header>
  );
}