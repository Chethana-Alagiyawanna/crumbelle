
"use client";

import {
  useCallback,
  useState,
  type ReactNode,
} from "react";

import { AdminSidebar } from "./admin-sidebar";
import { AdminTopbar } from "./admin-topbar";
import { AdminMobileSidebar } from "./admin-mobile-sidebar";

interface AdminShellProps {
  children: ReactNode;
}

export function AdminShell({
  children,
}: AdminShellProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] =
    useState(false);

  const openMobileSidebar = useCallback(() => {
    setIsMobileSidebarOpen(true);
  }, []);

  const closeMobileSidebar = useCallback(() => {
    setIsMobileSidebarOpen(false);
  }, []);

  return (
    <div className="
      flex min-h-dvh w-full
      bg-ivory
    ">

      {/* Accessibility skip link */}

      <a
        href="#admin-main-content"
        className="
          sr-only
          focus:not-sr-only
          focus:fixed focus:left-4 focus:top-4
          focus:z-[100]
          focus:rounded-brand-md
          focus:bg-burgundy
          focus:px-4 focus:py-3
          focus:text-white
        "
      >
        Skip to main content
      </a>

      {/* Desktop sidebar */}

      <div className="
        sticky top-0
        hidden h-dvh shrink-0
        lg:block
      ">
        <AdminSidebar />
      </div>

      {/* Mobile and tablet sidebar */}

      <AdminMobileSidebar
        isOpen={isMobileSidebarOpen}
        onClose={closeMobileSidebar}
      />

      {/* Main admin workspace */}

      <div className="
        flex min-w-0 flex-1
        flex-col
      ">

        {/* Shared admin topbar */}

        <AdminTopbar
          onMenuClick={openMobileSidebar}
          adminName="Administrator"
          adminRole="Admin"
        />

        {/* Dynamic page content */}

        <main
          id="admin-main-content"
          tabIndex={-1}
          className="
            min-w-0 flex-1
            p-4 sm:p-6 lg:p-8
          "
        >

          <div className="
            mx-auto w-full
            max-w-[1600px]
          ">
            {children}
          </div>

        </main>

        {/* Shared admin footer */}

        <footer className="
          border-t border-border
          bg-white px-4 py-4
          sm:px-6 lg:px-8
        ">

          <div className="
            mx-auto flex max-w-[1600px]
            flex-col items-center
            justify-between gap-2
            text-xs text-text-muted
            sm:flex-row
          ">

            <p>
              © {new Date().getFullYear()} Crumbelle.
              All rights reserved.
            </p>

            <p>
              Admin Portal · Version 1.0
            </p>

          </div>

        </footer>

      </div>

    </div>
  );
}
