import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { PageHeader } from "@/components/ui/page-header";

import type {
  BreadcrumbItem,
} from "@/components/ui/breadcrumb";

/* =========================================
   Types
========================================= */

export type CustomerPageHeaderVariant =
  | "classic"
  | "luxury"
  | "minimal"
  | "banner";

export interface CustomerPageHeaderProps {
  title: string;
  description?: string;
  subtitle?: string;
  icon?: LucideIcon;
  badge?: ReactNode;
  actions?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  showBreadcrumbs?: boolean;
  showDecoration?: boolean;
  variant?: CustomerPageHeaderVariant;
  backgroundImage?: string;
  backHref?: string;
  backLabel?: string;
  className?: string;
}

/* =========================================
   Decorative Elements
========================================= */

function HeaderDecoration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Left Decorative Circles */}

      <div
        className={cn(
          "absolute -left-24 -top-24",
          "h-64 w-64 rounded-full",
          "border border-gold/20"
        )}
      />

      <div
        className={cn(
          "absolute -left-16 -top-16",
          "h-48 w-48 rounded-full",
          "border border-gold/20"
        )}
      />

      {/* Right Decorative Circles */}

      <div
        className={cn(
          "absolute -bottom-32 -right-24",
          "h-80 w-80 rounded-full",
          "border border-gold/20"
        )}
      />

      <div
        className={cn(
          "absolute -bottom-20 -right-12",
          "h-56 w-56 rounded-full",
          "border border-gold/20"
        )}
      />

      {/* Decorative Diamonds */}

      <div
        className={cn(
          "absolute left-[12%] top-[30%]",
          "h-3 w-3 rotate-45",
          "border border-gold/40"
        )}
      />

      <div
        className={cn(
          "absolute bottom-[25%] right-[12%]",
          "h-3 w-3 rotate-45",
          "border border-gold/40"
        )}
      />
    </div>
  );
}

/* =========================================
   Gold Divider
========================================= */

function HeaderDivider() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-3"
    >
      <span className="h-px w-12 bg-gold" />

      <span className="h-2 w-2 rotate-45 border border-gold" />

      <span className="h-px w-12 bg-gold" />
    </div>
  );
}

/* =========================================
   Variant Styles
========================================= */

const variantStyles = {
  classic: cn(
    "bg-ivory",
    "border-b border-border",
    "py-10 sm:py-14"
  ),

  luxury: cn(
    "border-b border-gold/20",
    "bg-linear-to-br",
    "from-ivory via-blush/60 to-ivory",
    "py-12 sm:py-16 lg:py-20"
  ),

  minimal: cn(
    "bg-transparent",
    "py-6 sm:py-8"
  ),

  banner: cn(
    "bg-burgundy-dark",
    "py-14 sm:py-20 lg:py-24"
  ),
};

/* =========================================
   Customer Page Header
========================================= */

export function CustomerPageHeader({
  title,
  description,
  subtitle,
  icon,
  badge,
  actions,
  breadcrumbs,
  showBreadcrumbs = true,
  showDecoration = true,
  variant = "luxury",
  backgroundImage,
  backHref,
  backLabel,
  className,
}: CustomerPageHeaderProps) {
  const isBanner = variant === "banner";

  const isMinimal = variant === "minimal";

  const breadcrumbItems = breadcrumbs ?? [
    {
      label: title,
    },
  ];

  return (
    <section
      className={cn(
        "relative isolate w-full overflow-hidden",
        variantStyles[variant],
        className
      )}
    >
      {/* Optional Background Image */}

      {isBanner && backgroundImage && (
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10",
            "bg-cover bg-center bg-no-repeat"
          )}
          style={{
            backgroundImage: `url("${backgroundImage}")`,
          }}
        />
      )}

      {/* Banner Overlay */}

      {isBanner && (
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10",
            "bg-linear-to-r",
            "from-burgundy-dark/95",
            "via-burgundy-dark/85",
            "to-burgundy/75"
          )}
        />
      )}

      {/* Decorative Background */}

      {showDecoration && !isMinimal && (
        <HeaderDecoration />
      )}

      {/* Main Header Content */}

      <div
        className={cn(
          "brand-container relative z-10",
          "flex flex-col gap-6"
        )}
      >
        <PageHeader
          title={title}
          description={description}
          subtitle={subtitle}
          icon={icon}
          badge={badge}
          actions={actions}
          backHref={backHref}
          backLabel={backLabel}
          size={isMinimal ? "md" : "lg"}
          align={isMinimal ? "left" : "center"}
          variant="default"
          breadcrumbs={
            showBreadcrumbs
              ? {
                  items: breadcrumbItems,
                  homeHref: "/",
                  homeLabel: "Home",
                  size: "sm",
                  align: isMinimal
                    ? "left"
                    : "center",
                  className: isBanner
                    ? "[&_a]:text-white/80 [&_a:hover]:text-white [&_span]:text-white/80 [&_[aria-current=page]]:text-gold"
                    : undefined,
                }
              : undefined
          }
          className={cn(
            isBanner && [
              "[&_h1]:text-white",
              "[&_p]:text-white/85",
              "[&_p.uppercase]:text-gold",
              "[&_a]:text-white/85",
              "[&_a:hover]:text-white",
            ]
          )}
        />

        {/* Decorative Gold Divider */}

        {showDecoration && !isMinimal && (
          <HeaderDivider />
        )}
      </div>
    </section>
  );
}