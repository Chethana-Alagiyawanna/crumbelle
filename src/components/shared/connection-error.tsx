"use client";

import { WifiOff } from "lucide-react";

import {
  ErrorState,
  type ErrorStateSize,
} from "@/components/ui/error-state";

export interface ConnectionErrorProps {
  title?: string;
  description?: string;
  size?: ErrorStateSize;
  onRetry?: () => void;
  isRetrying?: boolean;
  showBorder?: boolean;
  className?: string;
}

export function ConnectionError({
  title = "Connection interrupted",
  description = "We couldn't connect to Crumbelle. Please check your internet connection and try again.",
  size = "md",
  onRetry,
  isRetrying = false,
  showBorder = true,
  className,
}: ConnectionErrorProps) {
  return (
    <ErrorState
      icon={WifiOff}
      variant="warning"
      title={title}
      description={description}
      size={size}
      onRetry={
        onRetry ?? (() => window.location.reload())
      }
      retryText="Reconnect"
      isRetrying={isRetrying}
      showBorder={showBorder}
      className={className}
    />
  );
}