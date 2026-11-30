import type { HTMLAttributes, ReactNode } from "react";

import { PackageOpen, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type EmptyStateSize = "sm" | "md" | "lg";

export type EmptyStateVariant =
  | "default"
  | "card"
  | "minimal";

export interface EmptyStateProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  description?: string;
  icon?: LucideIcon;
  illustration?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  size?: EmptyStateSize;
  variant?: EmptyStateVariant;
}

const sizeStyles = {
  sm: {
    container: "min-h-[180px] px-4 py-6",
    iconContainer: "h-14 w-14",
    icon: "h-7 w-7",
    title: "text-lg",
    description: "text-xs",
  },

  md: {
    container: "min-h-[300px] px-6 py-10",
    iconContainer: "h-20 w-20",
    icon: "h-10 w-10",
    title: "text-2xl",
    description: "text-sm",
  },

  lg: {
    container: "min-h-[450px] px-6 py-16",
    iconContainer: "h-24 w-24",
    icon: "h-12 w-12",
    title: "text-3xl sm:text-4xl",
    description: "text-base",
  },
};

const variantStyles: Record<
  EmptyStateVariant,
  string
> = {
  default: "bg-transparent",

  card: `
    rounded-brand-lg
    border border-border
    bg-white shadow-brand-sm
  `,

  minimal: `
    rounded-brand-lg
    border border-dashed border-border
    bg-surface-muted
  `,
};

export function EmptyState({
  title,
  description,
  icon: Icon = PackageOpen,
  illustration,
  action,
  secondaryAction,
  size = "md",
  variant = "default",
  className,
  ...props
}: EmptyStateProps) {
  const styles = sizeStyles[size];

  return (
    <div
      {...props}
      className={cn(
        "flex w-full flex-col",
        "items-center justify-center",
        "text-center",
        styles.container,
        variantStyles[variant],
        className
      )}
    >
      {/* Icon or custom illustration */}
      {illustration ? (
        <div
          aria-hidden="true"
          className="mb-6 max-w-full"
        >
          {illustration}
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={cn(
            "mb-5 flex shrink-0",
            "items-center justify-center",
            "rounded-full border border-gold/30",
            "bg-blush/60",
            styles.iconContainer
          )}
        >
          <Icon
            strokeWidth={1.5}
            className={cn(
              "text-burgundy",
              styles.icon
            )}
          />
        </div>
      )}

      {/* Title */}
      <h2
        className={cn(
          "font-serif font-semibold",
          "text-burgundy",
          styles.title
        )}
      >
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p
          className={cn(
            "mt-3 max-w-md",
            "leading-relaxed",
            "text-text-secondary",
            styles.description
          )}
        >
          {description}
        </p>
      )}

      {/* Action buttons */}
      {(action || secondaryAction) && (
        <div
          className="
            mt-6 flex flex-wrap
            items-center justify-center
            gap-3
          "
        >
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}