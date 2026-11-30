"use client";

import {
  PackageOpen,
  SearchX,
  RotateCcw,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

import type {
  DataTableEmptyProps,
} from "./types";

/* =========================================
   Data Table Empty State
========================================= */

export function DataTableEmpty({
  colSpan,
  config,
  className,
}: DataTableEmptyProps) {
  const isFiltered =
    config?.isFiltered ?? false;

  const searchQuery =
    config?.searchQuery?.trim();

  /* =========================================
     Default Empty State Content
  ========================================= */

  const defaultTitle = isFiltered
    ? "No matching records"
    : "No records found";

  const defaultDescription = isFiltered
    ? searchQuery
      ? `No records match "${searchQuery}". Try a different search or clear your filters.`
      : "No records match your current filters. Try adjusting or clearing your filters."
    : "There are no records to display at the moment.";

  /* =========================================
     Empty State Icon
  ========================================= */

  const Icon =
    config?.icon ??
    (isFiltered
      ? SearchX
      : PackageOpen);

  /* =========================================
     Empty State Action
  ========================================= */

  const action =
    config?.action ??
    (isFiltered &&
    config?.onClearFilters ? (
      <Button
        variant="outline"
        size="sm"
        onClick={config.onClearFilters}
      >
        <RotateCcw
          size={15}
          aria-hidden="true"
        />

        Clear Filters
      </Button>
    ) : undefined);

  /* =========================================
     Component Render
  ========================================= */

  return (
    <tr>
      <td
        colSpan={Math.max(1, colSpan)}
        className={cn(
          "px-4 py-8 sm:px-6 sm:py-10",
          "text-center align-middle",
          className
        )}
      >
        <EmptyState
          title={
            config?.title ??
            defaultTitle
          }
          description={
            config?.description ??
            defaultDescription
          }
          icon={Icon}
          action={action}
          size="md"
          variant="default"
          className="mx-auto max-w-lg"
        />
      </td>
    </tr>
  );
}