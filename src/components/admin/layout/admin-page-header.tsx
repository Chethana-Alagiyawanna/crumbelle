import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { Badge } from "@/components/ui/badge";

import { PageHeader } from "@/components/ui/page-header";

import type {
  BreadcrumbItem,
} from "@/components/ui/breadcrumb";

/* =========================================
   Types
========================================= */

export type AdminPageHeaderVariant =
  | "default"
  | "card"
  | "compact";

export type AdminPageHeaderStatus =
  | "active"
  | "inactive"
  | "pending"
  | "draft"
  | "published"
  | "completed"
  | "archived";

export interface AdminPageHeaderProps {
  title: string;
  description?: string;
  subtitle?: string;
  icon?: LucideIcon;
  badge?: ReactNode;
  actions?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  showBreadcrumbs?: boolean;
  backHref?: string;
  backLabel?: string;
  count?: number;
  countLabel?: string;
  status?: AdminPageHeaderStatus;
  statusLabel?: string;
  variant?: AdminPageHeaderVariant;
  showDivider?: boolean;
  className?: string;
}

/* =========================================
   Status Configuration
========================================= */

const statusConfig = {
  active: {
    label: "Active",
    variant: "success",
  },

  inactive: {
    label: "Inactive",
    variant: "default",
  },

  pending: {
    label: "Pending",
    variant: "warning",
  },

  draft: {
    label: "Draft",
    variant: "secondary",
  },

  published: {
    label: "Published",
    variant: "success",
  },

  completed: {
    label: "Completed",
    variant: "success",
  },

  archived: {
    label: "Archived",
    variant: "default",
  },
} as const;

/* =========================================
   Admin Page Header
========================================= */

export function AdminPageHeader({
  title,
  description,
  subtitle,
  icon,
  badge,
  actions,
  breadcrumbs,
  showBreadcrumbs = true,
  backHref,
  backLabel = "Go Back",
  count,
  countLabel = "records",
  status,
  statusLabel,
  variant = "default",
  showDivider = false,
  className,
}: AdminPageHeaderProps) {
  const isCompact = variant === "compact";

  const breadcrumbItems = breadcrumbs ?? [
    {
      label: title,
    },
  ];

  const currentStatus = status
    ? statusConfig[status]
    : undefined;

  const hasBadges =
    count !== undefined ||
    Boolean(currentStatus) ||
    Boolean(badge);

  /* =========================================
     Header Badges
  ========================================= */

  const headerBadges = hasBadges ? (
    <div className="flex flex-wrap items-center gap-2">

      {/* Record Count */}

      {count !== undefined && (
        <Badge variant="soft" size="md">
          {count.toLocaleString("en-LK")}{" "}
          {countLabel}
        </Badge>
      )}

      {/* Status Badge */}

      {currentStatus && (
        <Badge
          variant={currentStatus.variant}
          size="md"
          dot
        >
          {statusLabel ?? currentStatus.label}
        </Badge>
      )}

      {/* Custom Badge */}

      {badge}

    </div>
  ) : undefined;

  return (
    <PageHeader
      title={title}
      description={description}
      subtitle={subtitle}
      icon={icon}
      badge={headerBadges}
      actions={actions}
      backHref={backHref}
      backLabel={backLabel}
      size={isCompact ? "sm" : "md"}
      variant={
        variant === "card"
          ? "card"
          : "default"
      }
      align="left"
      showDivider={showDivider}
      breadcrumbs={
        showBreadcrumbs
          ? {
              items: breadcrumbItems,
              homeHref: "/admin/dashboard",
              homeLabel: "Dashboard",
              size: "sm",
              align: "left",
            }
          : undefined
      }
      className={cn(
        "min-w-0",
        isCompact && "gap-3",
        className
      )}
    />
  );
}