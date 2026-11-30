"use client";

import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { DataTableSelection } from "./data-table-selection";

import type {
  DataTableHeaderProps,
  DataTableAlignment,
  DataTableSize,
} from "./types";

/* =========================================
   Header Size Configuration
========================================= */

const headerSizes: Record<
  DataTableSize,
  string
> = {
  sm: "px-3 py-2.5 text-xs",
  md: "px-4 py-3.5 text-xs",
  lg: "px-5 py-4 text-sm",
};

/* =========================================
   Column Alignment Configuration
========================================= */

const textAlignments: Record<
  DataTableAlignment,
  string
> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const flexAlignments: Record<
  DataTableAlignment,
  string
> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

/* =========================================
   Main Data Table Header
========================================= */

export function DataTableHeader<T>({
  columns,

  size,

  sortable,
  sort,
  onSortChange,

  showSelection,
  showSelectAll,
  allSelected,
  someSelected,
  selectionDisabled,
  onSelectAll,

  showActions,
  actionsLabel,

  stickyHeader = false,

  className,
}: DataTableHeaderProps<T>) {
  return (
    <thead
      className={cn(
        "border-b border-border",
        "bg-surface-muted",
        stickyHeader &&
          "sticky top-0 z-20 shadow-brand-sm",
        className
      )}
    >
      <tr>

        {/* =================================
            Select All Checkbox
        ================================= */}

        {showSelection && (
          <th
            scope="col"
            className={cn(
              "w-12",
              headerSizes[size]
            )}
          >
            {showSelectAll ? (
              <div className="flex items-center justify-center">
                <DataTableSelection
                  checked={allSelected}
                  indeterminate={someSelected}
                  disabled={selectionDisabled}
                  label="Select all rows"
                  onChange={onSelectAll}
                />
              </div>
            ) : (
              <span className="sr-only">
                Row selection
              </span>
            )}
          </th>
        )}

        {/* =================================
            Dynamic Column Headers
        ================================= */}

        {columns.map((column) => {
          const alignment =
            column.align ?? "left";

          const canSort =
            sortable &&
            column.sortable === true;

          const isSorted =
            sort?.columnId === column.id;

          const isAscending =
            isSorted &&
            sort.direction === "asc";

          const isDescending =
            isSorted &&
            sort.direction === "desc";

          const SortIcon = isAscending
            ? ArrowUp
            : isDescending
              ? ArrowDown
              : ArrowUpDown;

          const ariaSort =
            canSort && isSorted
              ? isAscending
                ? "ascending"
                : "descending"
              : undefined;

          const nextSortLabel =
            !isSorted
              ? "Sort ascending"
              : isAscending
                ? "Sort descending"
                : "Clear sorting";

          return (
            <th
              key={column.id}
              scope="col"
              aria-sort={ariaSort}
              style={{
                width: column.width,
                minWidth: column.minWidth,
                maxWidth: column.maxWidth,
              }}
              className={cn(
                "whitespace-nowrap",
                "font-semibold",
                "uppercase tracking-wider",
                "text-text-secondary",
                headerSizes[size],
                textAlignments[alignment],

                column.hideOnMobile &&
                  "hidden md:table-cell",

                column.className,
                column.headerClassName
              )}
            >

              {/* Sortable Column */}

              {canSort ? (
                <button
                  type="button"
                  onClick={() =>
                    onSortChange(column.id)
                  }
                  title={nextSortLabel}
                  className={cn(
                    "group inline-flex w-full",
                    "items-center gap-2",
                    "rounded-brand-sm",
                    "text-inherit",
                    "font-inherit",
                    "uppercase tracking-wider",
                    "transition-colors",
                    "hover:text-burgundy",
                    "focus-visible:outline-2",
                    "focus-visible:outline-offset-4",
                    "focus-visible:outline-burgundy",

                    flexAlignments[alignment],

                    isSorted &&
                      "text-burgundy"
                  )}
                >
                  <span>
                    {column.header}
                  </span>

                  <SortIcon
                    size={14}
                    strokeWidth={2}
                    aria-hidden="true"
                    className={cn(
                      "shrink-0",
                      "transition-colors",

                      isSorted
                        ? "text-burgundy"
                        : [
                            "text-text-muted",
                            "group-hover:text-burgundy",
                          ]
                    )}
                  />
                </button>
              ) : (

                /* Non-Sortable Column */

                <span>
                  {column.header}
                </span>
              )}
            </th>
          );
        })}

        {/* =================================
            Row Actions Header
        ================================= */}

        {showActions && (
          <th
            scope="col"
            className={cn(
              "w-32 whitespace-nowrap",
              "text-right font-semibold",
              "uppercase tracking-wider",
              "text-text-secondary",
              headerSizes[size]
            )}
          >
            {actionsLabel}
          </th>
        )}

      </tr>
    </thead>
  );
}