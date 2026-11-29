
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const customerNavigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Shop",
    href: "/shop",
  },
  {
    label: "Custom Cakes",
    href: "/custom-cake",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
] as const;

export function DesktopNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-6 lg:flex xl:gap-8"
    >
      {customerNavigation.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={
              pathname === item.href
                ? "page"
                : undefined
            }
            className={cn(
              "group relative whitespace-nowrap",
              "py-3 text-sm font-medium",
              "transition-colors duration-200",
              isActive
                ? "text-burgundy"
                : "text-text-primary hover:text-burgundy"
            )}
          >
            {item.label}

            <span
              aria-hidden="true"
              className={cn(
                "absolute bottom-1 left-0",
                "h-0.5 w-full rounded-full",
                "origin-center bg-burgundy",
                "transition-transform duration-200",
                isActive
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              )}
            />
          </Link>
        );
      })}
    </nav>
  );
}
