import type { HTMLAttributes } from "react";

import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

export type SpinnerSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl";

export type SpinnerVariant =
  | "primary"
  | "secondary"
  | "white"
  | "muted"
  | "current";

export interface SpinnerProps
  extends HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize;
  variant?: SpinnerVariant;
  label?: string;
  showLabel?: boolean;
  centered?: boolean;
}

const spinnerSizes: Record<SpinnerSize, string> = {
  xs: "h-4 w-4",
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-10 w-10",
  xl: "h-14 w-14",
};

const spinnerVariants: Record<
  SpinnerVariant,
  string
> = {
  primary: "text-burgundy",
  secondary: "text-gold-dark",
  white: "text-white",
  muted: "text-text-muted",
  current: "text-current",
};

export function Spinner({
  size = "md",
  variant = "primary",
  label = "Loading...",
  showLabel = false,
  centered = false,
  className,
  ...props
}: SpinnerProps) {
  return (
    <div
      {...props}
      role="status"
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-2",

        centered &&
          "flex w-full flex-col justify-center",

        spinnerVariants[variant],

        className
      )}
    >
      <LoaderCircle
        aria-hidden="true"
        strokeWidth={2.5}
        className={cn(
          "shrink-0 animate-spin",
          "motion-reduce:animate-none",
          spinnerSizes[size]
        )}
      />

      <span
        className={cn(
          showLabel
            ? "text-sm font-medium"
            : "sr-only"
        )}
      >
        {label}
      </span>
    </div>
  );
}