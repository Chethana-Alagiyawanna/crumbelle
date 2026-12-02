import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  CakeGrid,
} from "@/components/customer/cakes/cake-grid";

import type {
  FeaturedProductsProps,
} from "./types";

export function FeaturedProducts({
  title,
  eyebrow,
  description,
  viewAllHref,
  viewAllLabel = "View All Cakes",
  className,
  ...gridProps
}: FeaturedProductsProps) {
  return (
    <section
      className={cn(
        "space-y-6 sm:space-y-8",
        className
      )}
    >
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-xs font-semibold tracking-widest text-gold-dark uppercase">
              {eyebrow}
            </p>
          )}

          <h2 className="section-heading">
            {title}
          </h2>

          {description && (
            <p className="section-description mt-2">
              {description}
            </p>
          )}
        </div>

        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy hover:underline"
          >
            {viewAllLabel}

            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </header>

      <CakeGrid
        columns={4}
        mobileColumns={2}
        {...gridProps}
      />
    </section>
  );
}