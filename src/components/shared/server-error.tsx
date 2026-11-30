"use client";

import Link from "next/link";

import {
  ServerCrash,
  Clock,
  ShieldAlert,
  CircleAlert,
  Home,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";

import {
  ErrorState,
  type ErrorStateSize,
  type ErrorStateVariant,
} from "@/components/ui/error-state";

import { cn } from "@/lib/utils";

/* =========================================
   Types
========================================= */

export type ServerErrorCode =
  | 401
  | 403
  | 500
  | 502
  | 503
  | 504;

export type ServerErrorContext =
  | "customer"
  | "admin";

interface ServerErrorConfig {
  title: string;
  description: string;
  icon: LucideIcon;
  variant: ErrorStateVariant;
  retryable: boolean;
}

export interface ServerErrorProps {
  code?: ServerErrorCode;
  context?: ServerErrorContext;
  title?: string;
  description?: string;
  size?: ErrorStateSize;
  onRetry?: () => void;
  isRetrying?: boolean;
  showBorder?: boolean;
  showErrorCode?: boolean;
  showHomeAction?: boolean;
  className?: string;
}

/* =========================================
   Error Configurations
========================================= */

const serverErrors: Record<
  ServerErrorCode,
  ServerErrorConfig
> = {
  401: {
    title: "Sign in required",
    description:
      "Please sign in to your account to access this page.",
    icon: ShieldAlert,
    variant: "warning",
    retryable: false,
  },

  403: {
    title: "Access denied",
    description:
      "You do not have permission to access this page or perform this action.",
    icon: ShieldAlert,
    variant: "warning",
    retryable: false,
  },

  500: {
    title: "Something went wrong",
    description:
      "We encountered an unexpected problem. Please try again in a moment.",
    icon: ServerCrash,
    variant: "error",
    retryable: true,
  },

  502: {
    title: "Service temporarily unavailable",
    description:
      "We're having trouble connecting to one of our services. Please try again shortly.",
    icon: ServerCrash,
    variant: "error",
    retryable: true,
  },

  503: {
    title: "We'll be back shortly",
    description:
      "Crumbelle is temporarily unavailable. Thank you for your patience.",
    icon: Clock,
    variant: "info",
    retryable: true,
  },

  504: {
    title: "Request timed out",
    description:
      "The server is taking longer than expected to respond. Please try again.",
    icon: CircleAlert,
    variant: "warning",
    retryable: true,
  },
};

/* =========================================
   Main Server Error Component
========================================= */

export function ServerError({
  code = 500,
  context = "customer",
  title,
  description,
  size = "lg",
  onRetry,
  isRetrying = false,
  showBorder = false,
  showErrorCode = true,
  showHomeAction = true,
  className,
}: ServerErrorProps) {
  const config = serverErrors[code];

  const isAdmin = context === "admin";

  const homeHref = isAdmin
    ? "/admin/dashboard"
    : "/";

  const loginHref = isAdmin
    ? "/admin/login"
    : "/login";

  const HomeIcon = isAdmin
    ? LayoutDashboard
    : Home;

  const linkStyles = cn(
    "inline-flex min-h-11 items-center",
    "justify-center gap-2",
    "rounded-brand-md",
    "border border-burgundy",
    "px-5 py-3",
    "text-sm font-medium text-burgundy",
    "transition-colors",
    "hover:bg-blush/50"
  );

  return (
    <ErrorState
      icon={config.icon}
      variant={config.variant}
      title={title ?? config.title}
      description={
        description ?? config.description
      }
      errorCode={
        showErrorCode
          ? String(code)
          : undefined
      }
      size={size}
      showBorder={showBorder}
      className={className}
      isRetrying={isRetrying}
      onRetry={
        config.retryable
          ? onRetry ??
            (() => window.location.reload())
          : undefined
      }
      retryText="Try Again"
      action={
        code === 401 ? (
          <Link
            href={loginHref}
            className={cn(
              "inline-flex min-h-11",
              "items-center justify-center",
              "rounded-brand-md",
              "bg-burgundy px-5 py-3",
              "text-sm font-medium text-white",
              "transition-colors",
              "hover:bg-burgundy-dark"
            )}
          >
            Sign In
          </Link>
        ) : undefined
      }
      secondaryAction={
        showHomeAction && (
          <Link
            href={homeHref}
            className={linkStyles}
          >
            <HomeIcon
              size={17}
              aria-hidden="true"
            />

            {isAdmin
              ? "Back to Dashboard"
              : "Back to Home"}
          </Link>
        )
      }
    />
  );
}