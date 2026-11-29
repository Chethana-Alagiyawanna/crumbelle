
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  CakeSlice,
  Search,
  Heart,
  UserRound,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";

import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";

interface CustomerHeaderProps {
  cartCount?: number;
  wishlistCount?: number;
}

export function CustomerHeader({
  cartCount = 0,
  wishlistCount = 0,
}: CustomerHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  const iconClassName = cn(
    "relative inline-flex h-10 w-10",
    "items-center justify-center",
    "rounded-full text-burgundy",
    "transition-colors duration-200",
    "hover:bg-blush"
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-white">

      <div className="brand-container">
        <div className="flex min-h-20 items-center justify-between gap-3 xl:gap-6">

          {/* Mobile menu button */}

          <button
            id="customer-menu-toggle"
            type="button"
            onClick={() =>
              setIsMenuOpen((previous) => !previous)
            }
            aria-label={
              isMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="customer-mobile-menu"
            className={cn(
              iconClassName,
              "shrink-0 lg:hidden"
            )}
          >
            {isMenuOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

          {/* Crumbelle brand */}

          <Link
            href="/"
            aria-label="Crumbelle homepage"
            onClick={() => setIsMenuOpen(false)}
            className="flex shrink-0 flex-col items-center justify-center"
          >
            <CakeSlice
              size={23}
              strokeWidth={1.5}
              className="hidden text-gold-dark sm:block"
              aria-hidden="true"
            />

            <span className="font-serif text-2xl font-semibold leading-tight text-burgundy sm:text-3xl">
              {brand.name}
            </span>

            <span className="text-[8px] font-medium uppercase tracking-[0.18em] text-gold-dark sm:text-[9px]">
              {brand.subtitle}
            </span>
          </Link>

          {/* Desktop navigation */}

          <DesktopNavigation />

          {/* Header actions */}

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">

            {/* Search */}

            <Link
              href="/shop?search=true"
              aria-label="Search cakes"
              className={iconClassName}
            >
              <Search
                size={21}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>

            {/* Wishlist */}

            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlistCount} items`}
              className={cn(
                iconClassName,
                "hidden sm:inline-flex"
              )}
            >
              <Heart
                size={21}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              {wishlistCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[9px] font-medium text-white"
                >
                  {wishlistCount > 99
                    ? "99+"
                    : wishlistCount}
                </span>
              )}
            </Link>

            {/* Customer account */}

            <Link
              href="/account"
              aria-label="My account"
              className={cn(
                iconClassName,
                "hidden sm:inline-flex"
              )}
            >
              <UserRound
                size={21}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>

            {/* Shopping cart */}

            <Link
              href="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
              className={iconClassName}
            >
              <ShoppingBag
                size={21}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              {cartCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[9px] font-medium text-white"
                >
                  {cartCount > 99
                    ? "99+"
                    : cartCount}
                </span>
              )}
            </Link>

          </div>
        </div>
      </div>

      {/* Mobile navigation */}

      <MobileNavigation
         isOpen={isMenuOpen}
         onClose={() => setIsMenuOpen(false)}
      />

    </header>
  );
}
