
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/layout/admin-shell";

export const metadata: Metadata = {
  title: {
    default: "Admin Portal",
    template: "%s | Crumbelle Admin",
  },

  description:
    "Crumbelle administration and store management portal.",

  robots: {
    index: false,
    follow: false,
  },
};

interface AdminDashboardLayoutProps {
  children: ReactNode;
}

export default function AdminDashboardLayout({
  children,
}: AdminDashboardLayoutProps) {
  return (
    <AdminShell>
      {children}
    </AdminShell>
  );
}
