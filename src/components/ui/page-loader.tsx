import type { HTMLAttributes } from "react";

import { CakeSlice } from "lucide-react";

import { Spinner } from "@/components/ui/spinner";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

export type PageLoaderVariant =
  | "fullscreen"
  | "section"
  | "compact";

export interface PageLoaderProps
  extends HTMLAttributes<HTMLDivElement> {
  variant?: PageLoaderVariant;
  message?: string;
  showLogo?: boolean;
  showTagline?: boolean;
}

const loaderVariants: Record<
  PageLoaderVariant,
  string
> = {
  fullscreen: "min-h-dvh px-6 py-12",

  section: "min-h-[400px] px-6 py-10",

  compact: "min-h-[200px] px-4 py-6",
};

export function PageLoader({
  variant = "fullscreen",
  message = "Preparing something sweet...",
  showLogo = true,
  showTagline = true,
  className,
  ...props
}: PageLoaderProps) {
  const isCompact = variant === "compact";

  return (
    <div
      {...props}
      className={cn(
        "flex w-full flex-col",
        "items-center justify-center",
        "bg-ivory text-center",
        loaderVariants[variant],
        className
      )}
    >
      {/* Brand identity */}
      {showLogo && (
        <div
          aria-hidden="true"
          className="flex flex-col items-center"
        >
          {/* Brand icon */}
          <div
            className={cn(
              "flex items-center justify-center",
              "rounded-full border border-gold",
              "bg-white shadow-brand-md",

              isCompact
                ? "h-16 w-16"
                : "h-24 w-24"
            )}
          >
            <CakeSlice
              strokeWidth={1.5}
              className={cn(
                "text-burgundy",

                isCompact
                  ? "h-8 w-8"
                  : "h-12 w-12"
              )}
            />
          </div>

          {/* Brand name */}
          <p
            className={cn(
              "mt-5 font-serif font-semibold",
              "tracking-wide text-burgundy",

              isCompact
                ? "text-2xl"
                : "text-4xl sm:text-5xl"
            )}
          >
            {brand.name}
          </p>

          {/* Brand subtitle */}
          <p
            className="
              mt-2 text-xs font-medium
              uppercase tracking-[0.25em]
              text-gold-dark
            "
          >
            The Cake Boutique
          </p>

          {/* Decorative divider */}
          <div className="mt-4 flex items-center gap-2">
            <span className="h-px w-10 bg-gold" />

            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />

            <span className="h-px w-10 bg-gold" />
          </div>

          {/* Brand tagline */}
          {showTagline && (
            <p
              className="
                mt-4 font-serif text-sm
                italic text-text-secondary
              "
            >
              {brand.tagline}
            </p>
          )}
        </div>
      )}

      {/* Loading indicator */}
      <div
        className={cn(
          "flex flex-col items-center",

          showLogo &&
            (isCompact ? "mt-6" : "mt-10")
        )}
      >
        <Spinner
          size={isCompact ? "sm" : "lg"}
          variant="primary"
          label={message}
          showLabel
          centered
          className="gap-4"
        />
      </div>
    </div>
  );
}