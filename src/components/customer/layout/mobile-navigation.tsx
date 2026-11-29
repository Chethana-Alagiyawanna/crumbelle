
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  CakeSlice,
  Cake,
  Info,
  Mail,
  Heart,
  UserRound,
  Package,
  CircleHelp,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { brand } from "@/config/brand";
import { customerNavigation } from "./desktop-navigation";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationIcons: Record<string, LucideIcon> = {
  "/": Home,
  "/shop": CakeSlice,
  "/custom-cake": Cake,
  "/about": Info,
  "/contact": Mail,
};

const accountNavigation = [
  {
    label: "My Wishlist",
    href: "/wishlist",
    icon: Heart,
  },
  {
    label: "My Account",
    href: "/account",
    icon: UserRound,
  },
  {
    label: "Track Order",
    href: "/track-order",
    icon: Package,
  },
  {
    label: "Help & Support",
    href: "/faq",
    icon: CircleHelp,
  },
];

export function MobileNavigation({
  isOpen,
  onClose,
}: MobileNavigationProps) {
  const pathname = usePathname();

  function isActiveRoute(href: string) {
    return href === "/"
      ? pathname === "/"
      : pathname === href ||
        pathname.startsWith(`${href}/`);
  }

  return (
    <nav
      id="customer-mobile-menu"
      aria-label="Mobile navigation"
      className={cn(
        "border-t border-border bg-white",
        "max-h-[calc(100dvh-5rem)] overflow-y-auto",
        "lg:hidden",
        !isOpen && "hidden"
      )}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          onClose();
          document
            .getElementById("customer-menu-toggle")
            ?.focus();
        }
      }}
    >
      <div className="brand-container py-4">

        {/* Main navigation */}

        <div className="flex flex-col gap-1">
          {customerNavigation.map((item) => {
            const Icon =
              navigationIcons[item.href] || Home;

            const isActive = isActiveRoute(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={
                  pathname === item.href
                    ? "page"
                    : undefined
                }
                className={cn(
                  "flex items-center gap-3",
                  "rounded-brand-md px-4 py-3",
                  "text-sm font-medium",
                  "transition-colors duration-200",
                  isActive
                    ? "bg-blush text-burgundy"
                    : "text-text-primary hover:bg-surface-muted hover:text-burgundy"
                )}
              >
                <Icon
                  size={20}
                  strokeWidth={1.7}
                  className="shrink-0 text-burgundy"
                  aria-hidden="true"
                />

                <span className="flex-1">
                  {item.label}
                </span>

                <ChevronRight
                  size={16}
                  className="text-text-muted"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>

        {/* Divider */}

        <div className="my-4 border-t border-border" />

        {/* Customer account navigation */}

        <div className="flex flex-col gap-1">
          {accountNavigation.map((item) => {
            const Icon = item.icon;
            const isActive = isActiveRoute(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={
                  pathname === item.href
                    ? "page"
                    : undefined
                }
                className={cn(
                  "flex items-center gap-3",
                  "rounded-brand-md px-4 py-3",
                  "text-sm font-medium",
                  "transition-colors duration-200",
                  isActive
                    ? "bg-blush text-burgundy"
                    : "text-text-primary hover:bg-surface-muted hover:text-burgundy"
                )}
              >
                <Icon
                  size={20}
                  strokeWidth={1.7}
                  className="shrink-0 text-burgundy"
                  aria-hidden="true"
                />

                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Brand tagline */}

        <div className="mt-5 rounded-brand-md bg-ivory px-4 py-5 text-center">
          <p className="font-serif text-lg font-semibold text-burgundy">
            {brand.name}
          </p>

          <p className="mt-1 text-xs italic text-gold-dark">
            {brand.tagline}
          </p>
        </div>

      </div>
    </nav>
  );
}
