import type { HTMLAttributes } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface TableSkeletonProps
  extends HTMLAttributes<HTMLDivElement> {
  rows?: number;
  columns?: number;
  showHeader?: boolean;
  showCheckbox?: boolean;
  showAvatar?: boolean;
  showActions?: boolean;
  showToolbar?: boolean;
  showPagination?: boolean;
}

export function TableSkeleton({
  rows = 5,
  columns = 5,
  showHeader = true,
  showCheckbox = true,
  showAvatar = false,
  showActions = true,
  showToolbar = true,
  showPagination = true,
  className,
  ...props
}: TableSkeletonProps) {
  const rowCount = Math.max(1, Math.floor(rows));
  const columnCount = Math.max(1, Math.floor(columns));

  return (
    <div
      {...props}
      role="status"
      className={cn(
        "overflow-hidden",
        "rounded-brand-lg",
        "border border-border",
        "bg-white shadow-brand-sm",
        className
      )}
    >
      <span className="sr-only">
        Loading table data. Please wait.
      </span>

      {/* Table toolbar */}
      {showToolbar && (
        <div
          className="
            flex flex-col gap-3
            border-b border-border p-4
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >
          {/* Search field */}
          <Skeleton
            className="
              h-10 w-full
              rounded-brand-md sm:w-64
            "
          />

          {/* Filter and action buttons */}
          <div className="flex flex-wrap gap-2">
            <Skeleton
              className="h-10 w-24 rounded-brand-md"
            />

            <Skeleton
              className="h-10 w-28 rounded-brand-md"
            />
          </div>
        </div>
      )}

      {/* Scrollable table */}
      <div className="overflow-x-auto">
        <table
          aria-hidden="true"
          className="w-full min-w-[600px] border-collapse"
        >
          {/* Table header */}
          {showHeader && (
            <thead className="bg-surface-muted">
              <tr className="border-b border-border">

                {showCheckbox && (
                  <th className="w-12 px-4 py-4">
                    <Skeleton
                      className="h-4 w-4 rounded-sm"
                    />
                  </th>
                )}

                {Array.from({
                  length: columnCount,
                }).map((_, index) => (
                  <th
                    key={index}
                    className="px-4 py-4"
                  >
                    <Skeleton
                      variant="text"
                      className="h-3 w-20"
                    />
                  </th>
                ))}

                {showActions && (
                  <th className="w-24 px-4 py-4">
                    <Skeleton
                      variant="text"
                      className="h-3 w-14"
                    />
                  </th>
                )}

              </tr>
            </thead>
          )}

          {/* Table rows */}
          <tbody>
            {Array.from({
              length: rowCount,
            }).map((_, rowIndex) => (
              <tr
                key={rowIndex}
                className="
                  border-b border-border-light
                  last:border-b-0
                "
              >
                {/* Selection checkbox */}
                {showCheckbox && (
                  <td className="px-4 py-4">
                    <Skeleton
                      className="h-4 w-4 rounded-sm"
                    />
                  </td>
                )}

                {/* Data columns */}
                {Array.from({
                  length: columnCount,
                }).map((_, columnIndex) => (
                  <td
                    key={columnIndex}
                    className="px-4 py-4"
                  >
                    {columnIndex === 0 &&
                    showAvatar ? (
                      <div className="flex items-center gap-3">
                        <Skeleton
                          variant="circle"
                          className="h-10 w-10"
                        />

                        <div className="min-w-24 space-y-2">
                          <Skeleton
                            variant="text"
                            className="h-3 w-24"
                          />

                          <Skeleton
                            variant="text"
                            className="h-2.5 w-16"
                          />
                        </div>
                      </div>
                    ) : (
                      <Skeleton
                        variant="text"
                        className={cn(
                          "h-3.5",
                          columnIndex % 3 === 0
                            ? "w-28"
                            : columnIndex % 3 === 1
                              ? "w-20"
                              : "w-16"
                        )}
                      />
                    )}
                  </td>
                ))}

                {/* Row actions */}
                {showActions && (
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Skeleton
                        className="h-8 w-8 rounded-brand-sm"
                      />

                      <Skeleton
                        className="h-8 w-8 rounded-brand-sm"
                      />
                    </div>
                  </td>
                )}

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {showPagination && (
        <div
          className="
            flex flex-col gap-3
            border-t border-border p-4
            sm:flex-row sm:items-center
            sm:justify-between
          "
        >
          {/* Results count */}
          <Skeleton
            variant="text"
            className="h-3.5 w-40"
          />

          {/* Pagination buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton
              className="h-9 w-16 rounded-brand-sm"
            />

            {Array.from({ length: 3 }).map(
              (_, index) => (
                <Skeleton
                  key={index}
                  className="h-9 w-9 rounded-brand-sm"
                />
              )
            )}

            <Skeleton
              className="h-9 w-16 rounded-brand-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}