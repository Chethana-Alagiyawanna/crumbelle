
import { CakeSlice } from "lucide-react";
import { brand } from "@/config/brand";

export default function HomePage() {
  return (
    <section className="brand-container flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">

      <CakeSlice
        size={64}
        strokeWidth={1.2}
        className="mb-6 text-gold-dark"
        aria-hidden="true"
      />

      <h1 className="font-serif text-5xl font-semibold text-burgundy sm:text-6xl lg:text-7xl">
        {brand.name}
      </h1>

      <p className="mt-3 text-sm font-medium uppercase tracking-[0.25em] text-gold-dark">
        {brand.subtitle}
      </p>

      <p className="mt-5 font-serif text-xl italic text-text-secondary">
        {brand.tagline}
      </p>

      <div className="my-8 h-px w-24 bg-gold" />

      <p className="max-w-md text-sm leading-relaxed text-text-muted">
        Our shared customer layout is ready for testing.
        The official homepage will be implemented during
        customer frontend development.
      </p>

    </section>
  );
}
