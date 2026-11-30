import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type SkeletonVariant =
  | "text"
  | "rectangle"
  | "rounded"
  | "circle";

export type SkeletonAnimation =
  | "pulse"
  | "none";

export interface SkeletonProps
  extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  width?: string | number;
  height?: string | number;
}

const skeletonVariants: Record<
  SkeletonVariant,
  string
> = {
  text: "h-4 w-full rounded-brand-sm",
  rectangle: "h-24 w-full rounded-none",
  rounded: "h-24 w-full rounded-brand-lg",
  circle: "h-12 w-12 rounded-full",
};

export function Skeleton({
  variant = "rounded",
  animation = "pulse",
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn(
        "shrink-0 bg-border",
        skeletonVariants[variant],
        animation === "pulse" &&
          "animate-pulse motion-reduce:animate-none",
        className
      )}
      style={{
        width,
        height,
        ...style,
      }}
    />
  );
}