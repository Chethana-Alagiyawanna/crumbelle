import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  AccountStatCardProps,
} from "./types";

export function AccountStatCard({
  statistic,
  className,
}: AccountStatCardProps) {
  const Icon = statistic.icon;

  const cardClassName = cn(
    "block rounded-brand-lg border border-border bg-white p-4 shadow-brand-sm sm:p-5",

    statistic.href &&
      "transition-colors hover:border-burgundy/40",

    className
  );

  const content = (
    <>
      <div className="flex items-center justify-between gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-brand-md bg-blush">
          <Icon
            className="h-5 w-5 text-burgundy"
            aria-hidden="true"
          />
        </div>

        {statistic.href && (
          <ArrowUpRight className="h-4 w-4 text-text-muted" />
        )}
      </div>

      <p className="mt-4 text-2xl font-semibold tabular-nums text-burgundy sm:text-3xl">
        {statistic.value}
      </p>

      <p className="mt-1 text-sm font-medium text-text-secondary">
        {statistic.label}
      </p>

      {statistic.description && (
        <p className="mt-2 text-xs text-text-muted">
          {statistic.description}
        </p>
      )}
    </>
  );

  return statistic.href ? (
    <Link
      href={statistic.href}
      className={cardClassName}
    >
      {content}
    </Link>
  ) : (
    <article className={cardClassName}>
      {content}
    </article>
  );
}