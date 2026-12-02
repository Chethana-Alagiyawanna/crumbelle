import {
    CakeSlice,
    Truck,
    Heart,
    ShieldCheck,
  } from "lucide-react";
  
  import { cn } from "@/lib/utils";
  
  import type {
    ServiceBenefit,
    ServiceBenefitsProps,
  } from "./types";
  
  export const defaultServiceBenefits:
    ServiceBenefit[] = [
      {
        id: "fresh",
        title: "Freshly Baked",
        description:
          "Prepared with care for your special moments.",
        icon: CakeSlice,
      },
      {
        id: "delivery",
        title: "Reliable Delivery",
        description:
          "Carefully packaged for your celebrations.",
        icon: Truck,
      },
      {
        id: "handcrafted",
        title: "Handcrafted with Love",
        description:
          "Thoughtfully designed cakes for every occasion.",
        icon: Heart,
      },
      {
        id: "checkout",
        title: "Secure Checkout",
        description:
          "A convenient and protected shopping experience.",
        icon: ShieldCheck,
      },
    ];
  
  export function ServiceBenefits({
    benefits = defaultServiceBenefits,
    variant = "default",
    className,
  }: ServiceBenefitsProps) {
    const isCompact =
      variant === "compact";
  
    return (
      <section
        aria-label="Why choose Crumbelle"
        className={cn(
          "grid grid-cols-2 gap-4 rounded-brand-lg border border-border-light bg-white p-4 sm:p-6 lg:grid-cols-4",
  
          className
        )}
      >
        {benefits.map((benefit) => {
          const Icon = benefit.icon;
  
          return (
            <article
              key={benefit.id}
              className={cn(
                "flex gap-3 p-2",
  
                isCompact
                  ? "flex-row items-start"
                  : "flex-col items-center text-center"
              )}
            >
              <div
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-full bg-blush text-burgundy",
  
                  isCompact
                    ? "h-10 w-10"
                    : "h-14 w-14"
                )}
              >
                <Icon
                  aria-hidden="true"
                  className="h-6 w-6"
                />
              </div>
  
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-burgundy">
                  {benefit.title}
                </h3>
  
                <p className="mt-1 text-xs leading-relaxed text-text-muted">
                  {benefit.description}
                </p>
              </div>
            </article>
          );
        })}
      </section>
    );
  }