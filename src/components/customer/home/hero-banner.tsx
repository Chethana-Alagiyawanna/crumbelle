import Link from "next/link";

import {
  ArrowRight,
  CakeSlice,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  HeroBannerProps,
} from "./types";

export function HeroBanner({
  eyebrow = "THE CAKE BOUTIQUE",
  title,
  description,
  imageUrl,
  imageAlt = "",
  primaryAction,
  secondaryAction,
  alignment = "left",
  variant = "split",
  className,
}: HeroBannerProps) {
  const isOverlay = variant === "overlay";

  const alignmentClasses = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  };

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden rounded-brand-xl bg-burgundy text-white",

        isOverlay
          ? "min-h-[440px] sm:min-h-[520px] lg:min-h-[600px]"
          : "grid lg:grid-cols-2",

        className
      )}
    >
      {isOverlay && imageUrl && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={imageAlt}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-burgundy-dark/75"
          />
        </>
      )}

      <div
        className={cn(
          "relative flex flex-col justify-center gap-5 p-8 sm:p-12 lg:p-16",

          isOverlay &&
            "min-h-[inherit] w-full",

          alignmentClasses[alignment]
        )}
      >
        <p className="text-xs font-semibold tracking-[0.25em] text-gold">
          {eyebrow}
        </p>

        <h1 className="max-w-3xl font-serif text-4xl leading-tight font-semibold text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        {description && (
          <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            {description}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-3">
          {primaryAction && (
            <Link
              href={primaryAction.href}
              className="inline-flex items-center justify-center gap-2 rounded-brand-md bg-gold px-6 py-3 text-sm font-semibold text-burgundy-dark transition-colors hover:bg-gold-light"
            >
              {primaryAction.label}

              <ArrowRight className="h-4 w-4" />
            </Link>
          )}

          {secondaryAction && (
            <Link
              href={secondaryAction.href}
              className="inline-flex items-center justify-center rounded-brand-md border border-white/50 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </div>

      {!isOverlay && (
        <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-burgundy-dark sm:min-h-[360px] lg:min-h-[500px]">
          {imageUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={imageUrl}
              alt={imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <CakeSlice
              aria-hidden="true"
              className="h-24 w-24 text-gold/50"
            />
          )}
        </div>
      )}
    </section>
  );
}