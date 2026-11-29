
import Link from "next/link";

import {
  CakeSlice,
  MapPin,
  Mail,
  ArrowRight,
  Heart,
} from "lucide-react";

import { brand } from "@/config/brand";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop Cakes", href: "/shop" },
  { label: "Custom Cakes", href: "/custom-cake" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const customerCareLinks = [
  { label: "My Account", href: "/account" },
  { label: "Track Order", href: "/track-order" },
  { label: "My Wishlist", href: "/wishlist" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Delivery & Pickup", href: "/delivery-policy" },
  { label: "Returns & Refunds", href: "/refund-policy" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

interface FooterLink {
  label: string;
  href: string;
}

interface FooterLinkGroupProps {
  title: string;
  links: FooterLink[];
}

function FooterLinkGroup({
  title,
  links,
}: FooterLinkGroupProps) {
  return (
    <div>
      <h3 className="mb-5 font-serif text-lg font-semibold text-gold">
        {title}
      </h3>

      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="
                text-sm text-ivory/80
                transition-colors duration-200
                hover:text-gold
              "
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CustomerFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-burgundy text-ivory">

      {/* Main footer */}

      <div className="brand-container py-12 lg:py-16">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand information */}

          <div className="space-y-5">

            <Link
              href="/"
              aria-label="Crumbelle homepage"
              className="inline-flex flex-col items-center"
            >
              <CakeSlice
                size={32}
                strokeWidth={1.4}
                className="mb-1 text-gold"
                aria-hidden="true"
              />

              <span className="font-serif text-3xl font-semibold text-white">
                {brand.name}
              </span>

              <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
                {brand.subtitle}
              </span>
            </Link>

            <p className="font-serif text-sm italic text-gold">
              {brand.tagline}
            </p>

            <p className="max-w-xs text-sm leading-relaxed text-ivory/80">
              Beautifully handcrafted cakes made with
              care, creativity and a little luxury
              for every special occasion.
            </p>

            <div className="flex items-center gap-2 text-sm text-ivory/80">
              <Heart
                size={16}
                className="text-gold"
                aria-hidden="true"
              />

              <span>Made with love in Sri Lanka</span>
            </div>

          </div>

          {/* Quick links */}

          <FooterLinkGroup
            title="Quick Links"
            links={quickLinks}
          />

          {/* Customer care */}

          <FooterLinkGroup
            title="Customer Care"
            links={customerCareLinks}
          />

          {/* Stay connected */}

          <div className="space-y-5">

            <h3 className="font-serif text-lg font-semibold text-gold">
              Stay Connected
            </h3>

            <p className="text-sm leading-relaxed text-ivory/80">
              Discover our latest cake collections,
              seasonal creations and special offers.
            </p>

            <Link
              href="/shop"
              className="
                group inline-flex items-center gap-2
                rounded-brand-md border border-gold
                px-4 py-2.5 text-sm font-medium
                text-gold transition-colors
                hover:bg-gold hover:text-burgundy
              "
            >
              Explore Our Collection

              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <div className="space-y-4 pt-2">

              <div className="flex items-center gap-3">
                <MapPin
                  size={18}
                  className="shrink-0 text-gold"
                  aria-hidden="true"
                />

                <span className="text-sm text-ivory/80">
                  {brand.country}
                </span>
              </div>

              <Link
                href="/contact"
                className="
                  flex items-center gap-3
                  text-sm text-ivory/80
                  transition-colors hover:text-gold
                "
              >
                <Mail
                  size={18}
                  className="shrink-0 text-gold"
                  aria-hidden="true"
                />

                Contact Our Team
              </Link>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom footer */}

      <div className="border-t border-white/15">

        <div className="brand-container flex flex-col items-center justify-between gap-4 py-6 text-center lg:flex-row lg:text-left">

          <p className="text-xs text-ivory/70">
            © {currentYear} {brand.name}.
            All rights reserved.
          </p>

          <nav
            aria-label="Legal information"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="
                  text-xs text-ivory/70
                  transition-colors hover:text-gold
                "
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 text-xs text-ivory/70">
            Crafted with

            <Heart
              size={13}
              className="fill-gold text-gold"
              aria-hidden="true"
            />

            by Crumbelle
          </div>

        </div>
      </div>

    </footer>
  );
}
