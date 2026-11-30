"use client";

import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import {
  CircleAlert,
  TriangleAlert,
  Info,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ErrorStateVariant =
  | "error"
  | "warning"
  | "info";

export type ErrorStateSize =
  | "sm"
  | "md"
  | "lg";

export interface ErrorStateProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  variant?: ErrorStateVariant;
  size?: ErrorStateSize;
  errorCode?: string;
  onRetry?: () => void;
  retryText?: string;
  isRetrying?: boolean;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  showBorder?: boolean;
}

const variantStyles = {
  error: {
    icon: CircleAlert,
    iconContainer: "bg-danger-light",
    iconColor: "text-danger",
    code: "bg-danger-light text-danger",
  },

  warning: {
    icon: TriangleAlert,
    iconContainer: "bg-warning-light",
    iconColor: "text-warning",
    code: "bg-warning-light text-warning",
  },

  info: {
    icon: Info,
    iconContainer: "bg-info-light",
    iconColor: "text-info",
    code: "bg-info-light text-info",
  },
};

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

export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load your information. Please try again.",
  icon,
  variant = "error",
  size = "md",
  errorCode,
  onRetry,
  retryText = "Try Again",
  isRetrying = false,
  action,
  secondaryAction,
  showBorder = true,
  className,
  ...props
}: ErrorStateProps) {
  const styles = variantStyles[variant];
  const dimensions = sizeStyles[size];

  const Icon = icon ?? styles.icon;

  return (
    <div
      {...props}
      className={cn(
        "flex w-full flex-col",
        "items-center justify-center",
        "text-center",
        dimensions.container,

        showBorder &&
          "rounded-brand-lg border border-border bg-white shadow-brand-sm",

        className
      )}
    >
      {/* Error icon */}
      <div
        aria-hidden="true"
        className={cn(
          "mb-5 flex shrink-0",
          "items-center justify-center",
          "rounded-full",
          styles.iconContainer,
          dimensions.iconContainer
        )}
      >
        <Icon
          strokeWidth={1.5}
          className={cn(
            styles.iconColor,
            dimensions.icon
          )}
        />
      </div>

      {/* Error message */}
      <div
        role={variant === "error" ? "alert" : "status"}
        className="flex flex-col items-center"
      >
        {/* Error code */}
        {errorCode && (
          <span
            className={cn(
              "mb-3 rounded-full",
              "px-3 py-1",
              "text-xs font-semibold",
              styles.code
            )}
          >
            Error {errorCode}
          </span>
        )}

        {/* Title */}
        <h2
          className={cn(
            "font-serif font-semibold",
            "text-burgundy",
            dimensions.title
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
              dimensions.description
            )}
          >
            {description}
          </p>
        )}
      </div>

      {/* Recovery actions */}
      {(onRetry || action || secondaryAction) && (
        <div
          className="
            mt-6 flex flex-wrap
            items-center justify-center
            gap-3
          "
        >
          {onRetry && (
            <Button
              type="button"
              onClick={onRetry}
              isLoading={isRetrying}
              disabled={isRetrying}
            >
              {!isRetrying && (
                <RefreshCw
                  size={17}
                  aria-hidden="true"
                />
              )}

              {isRetrying
                ? "Retrying..."
                : retryText}
            </Button>
          )}

          {action}

          {secondaryAction}
        </div>
      )}

      {/* Accessible retry status */}
      {isRetrying && (
        <span
          role="status"
          className="sr-only"
        >
          Retrying. Please wait.
        </span>
      )}
    </div>
  );
}