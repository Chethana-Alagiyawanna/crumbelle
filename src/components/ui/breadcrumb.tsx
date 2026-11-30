import Link from "next/link";

import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import {
  House,
  ChevronRight,
  Slash,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

/* =========================================
   Types
========================================= */

export interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: LucideIcon;
}

export type BreadcrumbSeparator =
  | "chevron"
  | "slash";

export type BreadcrumbSize =
  | "sm"
  | "md"
  | "lg";

export interface BreadcrumbProps
  extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  showHome?: boolean;
  homeHref?: string;
  homeLabel?: string;
  showHomeLabel?: boolean;
  separator?: BreadcrumbSeparator;
  customSeparator?: ReactNode;
  size?: BreadcrumbSize;
  align?: "left" | "center" | "right";
}

/* =========================================
   Component Styles
========================================= */

const sizeStyles = {
  sm: {
    text: "text-xs",
    icon: "h-3.5 w-3.5",
    separator: "h-3 w-3",
    gap: "gap-1.5",
  },

  md: {
    text: "text-sm",
    icon: "h-4 w-4",
    separator: "h-3.5 w-3.5",
    gap: "gap-2",
  },

  lg: {
    text: "text-base",
    icon: "h-5 w-5",
    separator: "h-4 w-4",
    gap: "gap-3",
  },
};

const alignmentStyles = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

/* =========================================
   Main Breadcrumb Component
========================================= */

export function Breadcrumb({
  items,
  showHome = true,
  homeHref = "/",
  homeLabel = "Home",
  showHomeLabel = true,
  separator = "chevron",
  customSeparator,
  size = "md",
  align = "left",
  className,
  ...props
}: BreadcrumbProps) {
  const styles = sizeStyles[size];

  const SeparatorIcon =
    separator === "slash"
      ? Slash
      : ChevronRight;

  const breadcrumbItems: BreadcrumbItem[] =
    showHome
      ? [
          {
            label: homeLabel,
            href: homeHref,
            icon: House,
          },
          ...items,
        ]
      : items;

  if (breadcrumbItems.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      {...props}
      className={cn(
        "w-full min-w-0",
        className
      )}
    >
      <ol
        className={cn(
          "flex flex-wrap items-center",
          styles.gap,
          styles.text,
          alignmentStyles[align]
        )}
      >
        {breadcrumbItems.map((item, index) => {
          const isLast =
            index === breadcrumbItems.length - 1;

          const isHome =
            showHome && index === 0;

          const Icon = item.icon;

          const content = (
            <>
              {Icon && (
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "shrink-0",
                    styles.icon
                  )}
                />
              )}

              {isHome && !showHomeLabel ? (
                <span className="sr-only">
                  {item.label}
                </span>
              ) : (
                <span className="break-words">
                  {item.label}
                </span>
              )}
            </>
          );

          return (
            <li
              key={`${item.label}-${index}`}
              className={cn(
                "flex min-w-0 items-center",
                styles.gap
              )}
            >
              {/* Separator */}
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="flex shrink-0 items-center text-text-muted"
                >
                  {customSeparator ?? (
                    <SeparatorIcon
                      className={styles.separator}
                    />
                  )}
                </span>
              )}

              {/* Current Page */}
              {isLast ? (
                <span
                  aria-current="page"
                  className={cn(
                    "inline-flex min-w-0 items-center",
                    "gap-1.5 font-medium",
                    "text-burgundy"
                  )}
                >
                  {content}
                </span>
              ) : item.href ? (
                /* Navigation Link */
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex min-w-0 items-center",
                    "gap-1.5 text-text-muted",
                    "transition-colors",
                    "hover:text-burgundy",
                    "hover:underline",
                    "underline-offset-4"
                  )}
                >
                  {content}
                </Link>
              ) : (
                /* Non-clickable Parent */
                <span
                  className={cn(
                    "inline-flex min-w-0 items-center",
                    "gap-1.5 text-text-muted"
                  )}
                >
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}