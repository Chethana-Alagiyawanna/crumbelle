import { cn } from "@/lib/utils";

import {
  PromotionCard,
} from "./promotion-card";

import {
  isPromotionActive,
} from "./promotion-utils";

import type {
  PromotionGridProps,
} from "./types";

const columnClasses = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
};

export function PromotionGrid({
  promotions,
  columns = 2,
  variant = "default",
  showCoupon = true,
  showExpiry = true,
  activeOnly = true,
  className,
}: PromotionGridProps) {
  const visiblePromotions = activeOnly
    ? promotions.filter((promotion) =>
        isPromotionActive(promotion)
      )
    : promotions;

  if (visiblePromotions.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Current promotions"
      className={cn(
        "grid gap-4 sm:gap-6",

        columnClasses[columns],

        className
      )}
    >
      {visiblePromotions.map((promotion) => (
        <PromotionCard
          key={promotion.id}
          promotion={promotion}
          variant={variant}
          showCoupon={showCoupon}
          showExpiry={showExpiry}
        />
      ))}
    </section>
  );
}