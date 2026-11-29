
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  CakeSlice,
  ExternalLink,
  X,
} from "lucide-react";

import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

import {
  adminNavigation,
  isAdminRouteActive,
} from "@/config/admin-navigation";

interface AdminSidebarProps {
  className?: string;
  onNavigate?: () => void;
  onClose?: () => void;
}

export function AdminSidebar({
  className,
  onNavigate,
  onClose,
}: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-dvh w-[var(--sidebar-width)]",
        "shrink-0 flex-col",
        "bg-burgundy text-white",
        className
      )}
    >

      {/* Sidebar branding */}

      <div className="relative shrink-0 border-b border-white/15 px-5 py-6">

        <Link
          href="/admin/dashboard"
          onClick={onNavigate}
          aria-label="Crumbelle admin dashboard"
          className="flex flex-col items-center justify-center"
        >
          <CakeSlice
            size={30}
            strokeWidth={1.4}
            className="mb-1 text-gold"
            aria-hidden="true"
          />

          <span className="font-serif text-3xl font-semibold leading-tight text-white">
            {brand.name}
          </span>

          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.25em] text-gold">
            Admin Portal
          </span>
        </Link>

        {/* Mobile close button */}

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin sidebar"
            className="
              absolute right-3 top-3
              flex h-8 w-8 items-center
              justify-center rounded-full
              text-white/80 transition-colors
              hover:bg-white/10 hover:text-white
            "
          >
            <X size={19} />
          </button>
        )}

      </div>

      {/* Scrollable navigation */}

      <nav
        aria-label="Admin navigation"
        className="
          min-h-0 flex-1
          overflow-y-auto overscroll-contain
          px-3 py-5
          [scrollbar-width:thin]
          [scrollbar-color:#a33250_transparent]
        "
      >

        <div className="space-y-6">

          {adminNavigation.map((group) => (
            <div key={group.title}>

              {/* Navigation group heading */}

              <p className="
                mb-2 px-3
                text-[10px] font-semibold
                uppercase tracking-[0.12em]
                text-gold
              ">
                {group.title}
              </p>

              {/* Navigation items */}

              <ul className="space-y-1">

                {group.items.map((item) => {
                  const Icon = item.icon;

                  const isActive =
                    isAdminRouteActive(
                      pathname,
                      item
                    );

                  return (
                    <li key={item.href}>

                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={
                          pathname === item.href
                            ? "page"
                            : undefined
                        }
                        className={cn(
                          "group relative flex",
                          "min-h-11 items-center gap-3",
                          "rounded-brand-md px-3 py-2.5",
                          "text-[13px] font-medium",
                          "transition-colors duration-200",

                          isActive
                            ? "bg-white/15 text-white"
                            : "text-white/80 hover:bg-white/10 hover:text-white"
                        )}
                      >

                        <Icon
                          size={19}
                          strokeWidth={1.7}
                          aria-hidden="true"
                          className="shrink-0 text-gold"
                        />

                        <span className="flex-1 leading-snug">
                          {item.label}
                        </span>

                        {/* Optional notification badge */}

                        {item.badge !== undefined &&
                          item.badge > 0 && (
                            <span className="
                              flex min-h-5 min-w-5
                              items-center justify-center
                              rounded-full bg-gold
                              px-1.5 text-[10px]
                              font-semibold text-burgundy
                            ">
                              {item.badge > 99
                                ? "99+"
                                : item.badge}
                            </span>
                          )}

                        {/* Active navigation indicator */}

                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="
                              absolute right-0
                              top-1/2 h-6 w-0.75
                              -translate-y-1/2
                              rounded-l-full bg-gold
                            "
                          />
                        )}

                      </Link>

                    </li>
                  );
                })}

              </ul>
            </div>
          ))}

        </div>

      </nav>

      {/* Sidebar footer */}

      <div className="shrink-0 border-t border-white/15 p-3">

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex items-center gap-3
            rounded-brand-md px-3 py-3
            text-sm font-medium text-white/80
            transition-colors duration-200
            hover:bg-white/10 hover:text-white
          "
        >
          <ExternalLink
            size={18}
            strokeWidth={1.7}
            className="text-gold"
            aria-hidden="true"
          />

          <span>View Store</span>
        </Link>

        <p className="mt-2 text-center text-[10px] tracking-wide text-gold/80">
          Crumbelle Admin · v1.0
        </p>

      </div>

    </aside>
  );
}
