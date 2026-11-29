
import type { ReactNode } from "react";

import { AnnouncementBar } from "@/components/customer/layout/announcement-bar";
import { CustomerHeader } from "@/components/customer/layout/customer-header";
import { CustomerFooter } from "@/components/customer/layout/customer-footer";

interface CustomerLayoutProps {
  children: ReactNode;
}

export default function CustomerLayout({
  children,
}: CustomerLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory">

      {/* Accessibility shortcut */}

      <a
        href="#main-content"
        className="
          sr-only
          focus:not-sr-only
          focus:fixed
          focus:left-4
          focus:top-4
          focus:z-50
          focus:rounded-brand-md
          focus:bg-burgundy
          focus:px-5
          focus:py-3
          focus:text-white
        "
      >
        Skip to main content
      </a>

      {/* Announcement bar */}

      <AnnouncementBar />

      {/* Shared customer header */}

      <CustomerHeader
        cartCount={0}
        wishlistCount={0}
      />

      {/* Dynamic page content */}

      <main
        id="main-content"
        className="flex-1"
        tabIndex={-1}
      >
        {children}
      </main>

      {/* Shared customer footer */}

      <CustomerFooter />

    </div>
  );
}

