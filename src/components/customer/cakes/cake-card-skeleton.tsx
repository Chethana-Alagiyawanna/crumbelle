import type { HTMLAttributes } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface CakeCardSkeletonProps
  extends HTMLAttributes<HTMLDivElement> {
  showRating?: boolean;
  showBadge?: boolean;
  showWishlist?: boolean;
  showButton?: boolean;
}

export function CakeCardSkeleton({
  showRating = true,
  showBadge = true,
  showWishlist = true,
  showButton = true,
  className,
  ...props
}: CakeCardSkeletonProps) {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn(
        "overflow-hidden",
        "rounded-brand-lg",
        "border border-border",
        "bg-white shadow-brand-sm",
        className
      )}
    >
      {/* Cake image */}
      <div className="relative">
        <Skeleton
          variant="rectangle"
          className="aspect-[4/3] h-auto w-full"
        />

        {/* Product badge */}
        {showBadge && (
          <Skeleton
            className="
              absolute left-3 top-3
              h-6 w-20
              rounded-full bg-white/70
            "
          />
        )}

        {/* Wishlist button */}
        {showWishlist && (
          <Skeleton
            variant="circle"
            className="
              absolute right-3 top-3
              h-9 w-9 bg-white/70
            "
          />
        )}
      </div>

      {/* Cake information */}
      <div className="space-y-3 p-4 sm:p-5">

        {/* Category */}
        <Skeleton
          variant="text"
          className="h-3 w-24"
        />

        {/* Cake name */}
        <Skeleton
          variant="text"
          className="h-5 w-4/5"
        />

        {/* Rating */}
        {showRating && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map(
                (_, index) => (
                  <Skeleton
                    key={index}
                    variant="circle"
                    className="h-3.5 w-3.5"
                  />
                )
              )}
            </div>

            <Skeleton
              variant="text"
              className="h-3 w-10"
            />
          </div>
        )}

        {/* Description */}
        <div className="space-y-2">
          <Skeleton
            variant="text"
            className="h-3 w-full"
          />

          <Skeleton
            variant="text"
            className="h-3 w-3/4"
          />
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 pt-1">
          <Skeleton
            variant="text"
            className="h-6 w-28"
          />

          <Skeleton
            variant="text"
            className="h-3 w-16"
          />
        </div>

        {/* Add to Cart button */}
        {showButton && (
          <Skeleton
            className="
              mt-2 h-11 w-full
              rounded-brand-md
            "
          />
        )}
      </div>
    </div>
  );
}

export interface CakeGridSkeletonProps {
  count?: number;
  columns?: 2 | 3 | 4;
  className?: string;
  cardProps?: CakeCardSkeletonProps;
}

const gridColumns = {
  2: "grid-cols-1 sm:grid-cols-2",

  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",

  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function CakeGridSkeleton({
  count = 8,
  columns = 4,
  className,
  cardProps,
}: CakeGridSkeletonProps) {
  return (
    <div
      role="status"
      className={cn(
        "grid gap-4 sm:gap-6",
        gridColumns[columns],
        className
      )}
    >
      <span className="sr-only">
        Loading cakes. Please wait.
      </span>

      {Array.from({ length: count }).map(
        (_, index) => (
          <CakeCardSkeleton
            key={index}
            {...cardProps}
          />
        )
      )}
    </div>
  );
}