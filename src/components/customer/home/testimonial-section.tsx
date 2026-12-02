import { cn } from "@/lib/utils";

import {
  TestimonialCard,
} from "./testimonial-card";

import type {
  TestimonialSectionProps,
} from "./types";

export function TestimonialSection({
  testimonials,
  title = "Sweet Words from Our Customers",
  description =
    "Discover what our customers love about Crumbelle.",
  className,
}: TestimonialSectionProps) {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      className={cn(
        "space-y-8",
        className
      )}
    >
      <header className="mx-auto max-w-2xl text-center">
        <p className="mb-2 text-xs font-semibold tracking-widest text-gold-dark uppercase">
          CUSTOMER STORIES
        </p>

        <h2 className="section-heading">
          {title}
        </h2>

        <p className="section-description mt-3">
          {description}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
          />
        ))}
      </div>
    </section>
  );
}