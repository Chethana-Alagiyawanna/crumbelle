
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AdminNotificationDropdown } from "./admin-notification-dropdown";
import { AdminProfileDropdown } from "./admin-profile-dropdown";

import {
  Menu,
  Search,
  ChevronRight,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  adminNavigation,
  getAdminPageTitle,
} from "@/config/admin-navigation";

interface AdminTopbarProps {
  onMenuClick: () => void;
  adminName?: string;
  adminRole?: string;
}

export function AdminTopbar({
  onMenuClick,
  adminName = "Administrator",
  adminRole = "Admin",
}: AdminTopbarProps) {
  const pathname = usePathname();

  const pageTitle = getAdminPageTitle(pathname);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [isSearchOpen, setIsSearchOpen] =
    useState(false);

  const normalizedQuery =
    searchQuery.trim().toLowerCase();

  const searchResults = normalizedQuery
    ? adminNavigation
        .flatMap((group) => group.items)
        .filter((item) =>
          item.label
            .toLowerCase()
            .includes(normalizedQuery)
        )
        .slice(0, 6)
    : [];

  function closeSearch() {
    setIsSearchOpen(false);
    setSearchQuery("");
  }

  const actionClassName = cn(
    "relative flex h-10 w-10 shrink-0",
    "items-center justify-center",
    "rounded-full text-burgundy",
    "transition-colors duration-200",
    "hover:bg-blush"
  );

  return (
    <header className="
      sticky top-0 z-30
      w-full border-b border-border
      bg-white
    ">

      <div className="
        flex min-h-[var(--topbar-height)]
        items-center justify-between
        gap-3 px-4 sm:px-6
      ">

        {/* Left section */}

        <div className="flex min-w-0 items-center gap-3">

          {/* Mobile sidebar toggle */}

          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open admin sidebar"
            className={cn(
              actionClassName,
              "lg:hidden"
            )}
          >
            <Menu size={24} strokeWidth={1.8} />
          </button>

          {/* Page title and breadcrumb */}

          <div className="min-w-0">

            <h1 className="
              truncate font-serif
              text-xl font-semibold
              text-burgundy sm:text-2xl
            ">
              {pageTitle}
            </h1>

            <div className="
              mt-0.5 hidden items-center
              gap-1.5 text-xs
              text-text-muted sm:flex
            ">

              <Link
                href="/admin/dashboard"
                className="hover:text-burgundy"
              >
                Admin Portal
              </Link>

              <ChevronRight
                size={12}
                aria-hidden="true"
              />

              <span className="truncate">
                {pageTitle}
              </span>

            </div>

          </div>

        </div>

        {/* Right section */}

        <div className="
          flex shrink-0 items-center
          gap-1 sm:gap-3
        ">

          {/* Desktop search */}

          <button
            type="button"
            onClick={() =>
              setIsSearchOpen((previous) => !previous)
            }
            aria-expanded={isSearchOpen}
            aria-controls="admin-search-panel"
            className="
              hidden h-10 w-56
              items-center gap-2
              rounded-brand-md border
              border-border bg-ivory
              px-3 text-left text-sm
              text-text-muted
              transition-colors
              hover:border-gold
              xl:flex 2xl:w-64
            "
          >
            <Search
              size={18}
              strokeWidth={1.7}
              aria-hidden="true"
            />

            <span>Search pages...</span>
          </button>

          {/* Mobile and tablet search */}

          <button
            type="button"
            onClick={() =>
              setIsSearchOpen((previous) => !previous)
            }
            aria-label="Search admin pages"
            aria-expanded={isSearchOpen}
            aria-controls="admin-search-panel"
            className={cn(
              actionClassName,
              "xl:hidden"
            )}
          >
            <Search size={21} strokeWidth={1.7} />
          </button>

          {/* Notification dropdown */}

           <AdminNotificationDropdown />

          {/* Divider */}

          <div className="
            hidden h-9 w-px
            bg-border sm:block
          " />

          {/* Administrator profile dropdown */}

            <AdminProfileDropdown
              adminName={adminName}
              adminRole={adminRole}
            />

        </div>

      </div>

      {/* Admin search panel */}

      {isSearchOpen && (
        <div
          id="admin-search-panel"
          className="
            absolute right-3 top-full mt-2
            w-[calc(100%-1.5rem)]
            max-w-md rounded-brand-lg
            border border-border bg-white
            p-4 shadow-brand-lg
            sm:right-6
          "
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeSearch();
            }
          }}
        >

          <div className="
            flex items-center gap-2
            rounded-brand-md border
            border-border px-3
            focus-within:border-burgundy
          ">

            <Search
              size={19}
              className="shrink-0 text-text-muted"
              aria-hidden="true"
            />

            <input
              autoFocus
              type="search"
              aria-label="Search admin pages"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              placeholder="Search admin pages..."
              className="
                min-w-0 flex-1 bg-transparent
                py-3 text-sm text-text-primary
                outline-none focus-visible:outline-none
              "
            />

            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="
                flex h-8 w-8 shrink-0
                items-center justify-center
                rounded-full text-text-muted
                hover:bg-blush hover:text-burgundy
              "
            >
              <X size={18} />
            </button>

          </div>

          <div className="mt-3">

            {!normalizedQuery ? (
              <p className="
                px-2 py-4 text-center
                text-sm text-text-muted
              ">
                Search for an admin page.
              </p>
            ) : searchResults.length === 0 ? (
              <p className="
                px-2 py-4 text-center
                text-sm text-text-muted
              ">
                No matching pages found.
              </p>
            ) : (
              <div className="space-y-1">

                {searchResults.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeSearch}
                      className="
                        flex items-center gap-3
                        rounded-brand-md px-3 py-3
                        text-sm text-text-primary
                        transition-colors
                        hover:bg-blush
                        hover:text-burgundy
                      "
                    >
                      <Icon
                        size={19}
                        className="shrink-0 text-burgundy"
                        aria-hidden="true"
                      />

                      <span className="flex-1">
                        {item.label}
                      </span>

                      <ChevronRight
                        size={15}
                        className="text-text-muted"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}

              </div>
            )}

          </div>

        </div>
      )}

    </header>
  );
}
