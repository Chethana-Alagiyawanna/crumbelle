
import {
    forwardRef,
    type HTMLAttributes,
  } from "react";
  
  import { cn } from "@/lib/utils";
  
  export type BadgeVariant =
    | "default"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "outline"
    | "soft";
  
  export type BadgeSize =
    | "sm"
    | "md"
    | "lg";
  
  export interface BadgeProps
    extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
    dot?: boolean;
  }
  
  const variants: Record<BadgeVariant, string> = {
    default:
      "bg-surface-muted text-text-secondary",
  
    primary:
      "bg-burgundy text-white",
  
    secondary:
      "bg-gold text-text-primary",
  
    success:
      "bg-success-light text-success",
  
    warning:
      "bg-warning-light text-warning",
  
    danger:
      "bg-danger-light text-danger",
  
    info:
      "bg-info-light text-info",
  
    outline:
      "border border-burgundy bg-transparent text-burgundy",
  
    soft:
      "bg-blush text-burgundy",
  };
  
  const sizes: Record<BadgeSize, string> = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-xs",
    lg: "px-3 py-1.5 text-sm",
  };
  
  export const Badge = forwardRef<
    HTMLSpanElement,
    BadgeProps
  >(
    (
      {
        className,
        variant = "default",
        size = "md",
        dot = false,
        children,
        ...props
      },
      ref
    ) => {
      return (
        <span
          ref={ref}
          className={cn(
            "inline-flex items-center justify-center gap-1.5",
            "rounded-full whitespace-nowrap font-medium",
            variants[variant],
            sizes[size],
            className
          )}
          {...props}
        >
          {dot && (
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
              aria-hidden="true"
            />
          )}
  
          {children}
        </span>
      );
    }
  );
  
  Badge.displayName = "Badge";
  