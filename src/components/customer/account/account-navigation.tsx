"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  UserRound,
  ShoppingBag,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  AccountNavigationItem,
  AccountNavigationProps,
} from "./types";

export const defaultAccountNavigation:
  AccountNavigationItem[] = [
    {
      id: "overview",
      label: "Account Overview",
      href: "/account",
      icon: LayoutDashboard,
    },
    {
      id: "profile",
      label: "Personal Information",
      href: "/account/profile",
      icon: UserRound,
    },
    {
      id: "orders",
      label: "My Orders",
      href: "/account/orders",
      icon: ShoppingBag,
    },
    {
      id: "wishlist",
      label: "My Wishlist",
      href: "/wishlist",
      icon: Heart,
    },
    {
      id: "addresses",
      label: "Saved Addresses",
      href: "/account/addresses",
      icon: MapPin,
    },
    {
      id: "payments",
      label: "Payment Methods",
      href: "/account/payment-methods",
      icon: CreditCard,
    },
    {
      id: "notifications",
      label: "Notifications",
      href: "/account/notifications",
      icon: Bell,
    },
    {
      id: "settings",
      label: "Account Settings",
      href: "/account/settings",
      icon: Settings,
    },
  ];

export function AccountNavigation({
  items = defaultAccountNavigation,
  activePath,
  orientation = "vertical",
  onLogout,
  className,
}: AccountNavigationProps) {
  const pathname = usePathname();

  const currentPath =
    activePath ?? pathname;

  const isHorizontal =
    orientation === "horizontal";

  const navigationItems:
    AccountNavigationItem[] =
    onLogout
      ? [
          ...items,
          {
            id: "logout",
            label: "Sign Out",
            icon: LogOut,
            danger: true,
            onClick: onLogout,
          },
        ]
      : items;

  return (
    <nav
      aria-label="Customer account navigation"
      className={cn(
        "rounded-brand-lg border border-border bg-white p-3",
        className
      )}
    >
      {!isHorizontal && (
        <h2 className="px-3 pb-3 pt-2 font-serif text-lg font-semibold text-burgundy">
          My Account
        </h2>
      )}

      <ul
        className={cn(
          isHorizontal
            ? "flex gap-2 overflow-x-auto"
            : "space-y-1"
        )}
      >
        {navigationItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            Boolean(item.href) &&
            (
              currentPath === item.href ||
              (
                item.href !== "/account" &&
                currentPath.startsWith(
                  `${item.href}/`
                )
              )
            );

          const itemClassName = cn(
            "flex w-full items-center gap-3 rounded-brand-md px-3 py-3 text-left text-sm font-medium transition-colors",

            isHorizontal &&
              "whitespace-nowrap",

            isActive
              ? "bg-blush text-burgundy"
              : item.danger
                ? "text-danger hover:bg-danger-light"
                : "text-text-secondary hover:bg-surface-muted hover:text-burgundy",

            item.disabled &&
              "cursor-not-allowed opacity-50"
          );

          const content = (
            <>
              <Icon
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />

              <span className="flex-1">
                {item.label}
              </span>

              {(item.badge ?? 0) > 0 && (
                <span className="rounded-full bg-burgundy px-2 py-0.5 text-[10px] text-white">
                  {item.badge}
                </span>
              )}

              {!isHorizontal &&
                !item.danger && (
                  <ChevronRight className="h-4 w-4 shrink-0 opacity-50" />
                )}
            </>
          );

          return (
            <li
              key={item.id}
              className={cn(
                isHorizontal && "shrink-0"
              )}
            >
              {item.href &&
              !item.disabled ? (
                <Link
                  href={item.href}
                  aria-current={
                    isActive
                      ? "page"
                      : undefined
                  }
                  className={itemClassName}
                >
                  {content}
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={
                    item.disabled ||
                    !item.onClick
                  }
                  onClick={item.onClick}
                  className={itemClassName}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}