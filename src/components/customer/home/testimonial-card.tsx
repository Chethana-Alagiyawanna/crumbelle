import {
    Quote,
    ShieldCheck,
  } from "lucide-react";
  
  import { cn } from "@/lib/utils";
  
  import {
    CustomerAvatar,
  } from "@/components/customer/account/customer-avatar";
  
  import {
    StarRating,
  } from "@/components/customer/reviews/star-rating";
  
  import type {
    TestimonialCardProps,
  } from "./types";
  
  export function TestimonialCard({
    testimonial,
    className,
  }: TestimonialCardProps) {
    return (
      <article
        className={cn(
          "flex h-full flex-col rounded-brand-lg border border-border bg-white p-5 shadow-brand-sm sm:p-6",
  
          className
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <StarRating
            rating={testimonial.rating}
            size="sm"
          />
  
          <Quote
            aria-hidden="true"
            className="h-8 w-8 text-gold"
          />
        </div>
  
        <blockquote className="my-5 flex-1 text-sm leading-relaxed text-text-secondary">
          “{testimonial.comment}”
        </blockquote>
  
        <div className="flex items-center gap-3 border-t border-border-light pt-4">
          <CustomerAvatar
            name={testimonial.customerName}
            imageUrl={testimonial.avatarUrl}
            size="lg"
          />
  
          <div className="min-w-0">
            <p className="break-words text-sm font-semibold text-burgundy">
              {testimonial.customerName}
            </p>
  
            {testimonial.occasion && (
              <p className="mt-1 text-xs text-text-muted">
                {testimonial.occasion}
              </p>
            )}
  
            {testimonial.isVerifiedPurchase && (
              <p className="mt-1 flex items-center gap-1 text-[10px] font-medium text-success">
                <ShieldCheck className="h-3.5 w-3.5" />
  
                Verified Purchase
              </p>
            )}
          </div>
        </div>
      </article>
    );
  }