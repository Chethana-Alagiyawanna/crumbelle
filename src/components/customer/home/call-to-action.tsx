import Link from "next/link";

import {
  ArrowRight,
  CakeSlice,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  CallToActionProps,
} from "./types";

const variantClasses = {
  burgundy:
    "bg-burgundy text-white",

  ivory:
    "bg-ivory text-burgundy",

  blush:
    "bg-blush text-burgundy",

  gold:
    "bg-gold-light text-burgundy-dark",
};

export function CallToAction({
  eyebrow,
  title,
  description,
  imageUrl,
  imageAlt = "",
  primaryAction,
  secondaryAction,
  variant = "burgundy",
  className,
}: CallToActionProps) {
  const isDark =
    variant === "burgundy";

  return (
    <section
      className={cn(
        "overflow-hidden rounded-brand-xl",

        variantClasses[variant],

        imageUrl &&
          "grid lg:grid-cols-2",

        className
      )}
    >
      <div
        className={cn(
          "flex flex-col justify-center gap-4 p-8 sm:p-12",

          !imageUrl &&
            "items-center text-center"
        )}
      >
        <CakeSlice
          aria-hidden="true"
          className={cn(
            "h-9 w-9",

            isDark
              ? "text-gold"
              : "text-gold-dark"
          )}
        />

        {eyebrow && (
          <p className="text-xs font-semibold tracking-widest uppercase opacity-85">
            {eyebrow}
          </p>
        )}

        <h2 className="max-w-2xl font-serif text-3xl font-semibold text-current sm:text-4xl">
          {title}
        </h2>

        {description && (
          <p className="max-w-xl text-sm leading-relaxed opacity-85">
            {description}
          </p>
        )}

        <div
          className={cn(
            "mt-3 flex flex-wrap gap-3",

            !imageUrl && "justify-center"
          )}
        >
          {primaryAction && (
            <Link
              href={primaryAction.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-brand-md px-6 py-3 text-sm font-semibold transition-colors",

                isDark
                  ? "bg-gold text-burgundy-dark hover:bg-gold-light"
                  : "bg-burgundy text-white hover:bg-burgundy-dark"
              )}
            >
              {primaryAction.label}

              <ArrowRight className="h-4 w-4" />
            </Link>
          )}

          {secondaryAction && (
            <Link
              href={secondaryAction.href}
              className="inline-flex items-center rounded-brand-md border border-current px-6 py-3 text-sm font-medium hover:bg-black/5"
            >
              {secondaryAction.label}
            </Link>
          )}
        </div>
      </div>

      {imageUrl && (
        <div className="relative min-h-[260px] overflow-hidden sm:min-h-[320px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      )}
    </section>
  );
}