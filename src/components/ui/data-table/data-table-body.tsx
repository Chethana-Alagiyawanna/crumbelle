"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { DataTableSelection } from "./data-table-selection";
import { DataTableRowActions } from "./data-table-row-actions";

import type {
  DataTableBodyProps,
  DataTableColumn,
  DataTableAlignment,
  DataTableSize,
} from "./types";

/* =========================================
   Cell Size Configuration
========================================= */

const cellSizes: Record<
  DataTableSize,
  string
> = {
  sm: "px-3 py-2 text-xs",
  md: "px-4 py-3.5 text-sm",
  lg: "px-5 py-5 text-base",
};

/* =========================================
   Cell Alignment Configuration
========================================= */

const cellAlignments: Record<
  DataTableAlignment,
  string
> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/* =========================================
   Default Cell Rendering
========================================= */

function renderCellValue<T>(
  row: T,
  column: DataTableColumn<T>,
  rowIndex: number
): ReactNode {
  // Custom cell rendering.

  if (column.cell) {
    return column.cell(row, rowIndex);
  }

  // Retrieve the column value.

  const value = column.accessorFn
    ? column.accessorFn(row)
    : column.accessorKey !== undefined
      ? row[column.accessorKey]
      : undefined;

  // Missing values.

  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return (
      <span className="text-text-muted">
        —
      </span>
    );
  }

  // Boolean values.

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  // Date values.

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      return "—";
    }

    return value.toLocaleDateString(
      "en-LK",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Colombo",
      }
    );
  }

  // Numeric and string values.

  if (
    typeof value === "number" ||
    typeof value === "string" ||
    typeof value === "bigint"
  ) {
    return String(value);
  }

  // Arrays.

  if (Array.isArray(value)) {
    return value.map(String).join(", ");
  }

  // Complex values require custom cells.

  return (
    <span className="text-text-muted">
      —
    </span>
  );
}

/* =========================================
   Data Table Body Component
========================================= */

export function DataTableBody<T>({
  data,
  columns,
  getRowId,

  size,
  striped,
  hoverable,

  showSelection,
  selectedIds,
  onSelectRow,
  isRowSelectable,

  rowActions = [],

  rowClick,
  getRowClassName,

  className,
}: DataTableBodyProps<T>) {
  const selectedIdSet = new Set(
    selectedIds
  );

  const showActions =
    rowActions.length > 0;

  return (
    <tbody
      className={cn(
        "divide-y divide-border-light",
        className
      )}
    >
      {data.map((row, rowIndex) => {
        const rowId = getRowId(row);

        const selectable =
          showSelection &&
          (isRowSelectable?.(row) ?? true);

        const isSelected =
          showSelection &&
          selectedIdSet.has(rowId);

        const isClickable =
          rowClick !== undefined &&
          (rowClick.isClickable?.(row) ??
            true);

        return (
          <tr
            key={`${typeof rowId}:${rowId}`}
            onClick={(event) => {
              const target = event.target;

              if (
                target instanceof Element &&
                target.closest(
                  "button, a, input, select, textarea, label, [role='button']"
                )
              ) {
                return;
              }

              if (isClickable) {
                rowClick?.onClick(
                  row,
                  rowIndex
                );
              }
            }}
            className={cn(
              "group",
              "transition-colors duration-150",

              striped &&
                rowIndex % 2 !== 0 &&
                "bg-surface-muted/50",

              hoverable &&
                "hover:bg-surface-muted",

              isSelected &&
                "bg-blush/40 hover:bg-blush/60",

              isClickable &&
                "cursor-pointer",

              getRowClassName?.(
                row,
                rowIndex
              )
            )}
          >
            {/* =================================
                Row Selection
            ================================= */}

            {showSelection && (
              <td
                className={cn(
                  "w-12 align-middle",
                  cellSizes[size]
                )}
              >
                <div className="flex items-center justify-center">
                  <DataTableSelection
                    checked={isSelected}
                    disabled={!selectable}
                    label={`Select row ${rowId}`}
                    onChange={(checked) =>
                      onSelectRow(
                        rowId,
                        checked
                      )
                    }
                  />
                </div>
              </td>
            )}

            {/* =================================
                Dynamic Table Cells
            ================================= */}

            {columns.map(
              (column, columnIndex) => {
                const alignment =
                  column.align ?? "left";

                const content =
                  renderCellValue(
                    row,
                    column,
                    rowIndex
                  );

                return (
                  <td
                    key={column.id}
                    style={{
                      width: column.width,
                      minWidth:
                        column.minWidth,
                      maxWidth:
                        column.maxWidth,
                    }}
                    className={cn(
                      "align-middle",
                      "text-text-primary",
                      "break-words",

                      cellSizes[size],

                      cellAlignments[
                        alignment
                      ],

                      column.hideOnMobile &&
                        "hidden md:table-cell",

                      column.className,
                      column.cellClassName
                    )}
                  >
                    {content}

                    {/* Keyboard-accessible row action */}

                    {columnIndex === 0 &&
                      isClickable && (
                        <button
                          type="button"
                          className={cn(
                            "sr-only",
                            "focus:not-sr-only",
                            "focus:mt-2",
                            "focus:rounded-brand-sm",
                            "focus:px-2 focus:py-1",
                            "focus:text-burgundy",
                            "focus:underline"
                          )}
                          onClick={(event) => {
                            event.stopPropagation();

                            rowClick?.onClick(
                              row,
                              rowIndex
                            );
                          }}
                        >
                          Open record {rowId}
                        </button>
                      )}
                  </td>
                );
              }
            )}

            {/* =================================
                Row Actions
            ================================= */}

            {showActions && (
              <td
                className={cn(
                  "whitespace-nowrap",
                  "text-right align-middle",
                  cellSizes[size]
                )}
              >
                <DataTableRowActions
                  row={row}
                  actions={rowActions}
                />
              </td>
            )}
          </tr>
        );
      })}
    </tbody>
  );
}