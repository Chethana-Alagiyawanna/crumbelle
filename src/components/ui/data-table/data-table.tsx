"use client";

import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";
import { notify } from "@/lib/toast";

import { Button } from "@/components/ui/button";
import { TableSkeleton } from "@/components/ui/table-skeleton";

import { DataTableHeader } from "./data-table-header";
import { DataTableBody } from "./data-table-body";
import { DataTableEmpty } from "./data-table-empty";

import type {
  DataTableProps,
  DataTableColumn,
  DataTableSort,
  DataTableSortValue,
  DataTableRowId,
  DataTableBulkAction,
} from "./types";

/* =========================================
   Sorting Utilities
========================================= */

function getSortValue<T>(
  row: T,
  column: DataTableColumn<T>
): DataTableSortValue {
  if (column.sortValue) {
    return column.sortValue(row);
  }

  const value = column.accessorFn
    ? column.accessorFn(row)
    : column.accessorKey !== undefined
      ? row[column.accessorKey]
      : undefined;

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean" ||
    value instanceof Date ||
    value === null ||
    value === undefined
  ) {
    return value;
  }

  return String(value);
}

function compareValues(
  first: DataTableSortValue,
  second: DataTableSortValue
): number {
  if (first == null && second == null) {
    return 0;
  }

  if (first == null) {
    return 1;
  }

  if (second == null) {
    return -1;
  }

  const firstValue =
    first instanceof Date
      ? first.getTime()
      : first;

  const secondValue =
    second instanceof Date
      ? second.getTime()
      : second;

  if (
    typeof firstValue === "number" &&
    typeof secondValue === "number"
  ) {
    return firstValue - secondValue;
  }

  if (
    typeof firstValue === "boolean" &&
    typeof secondValue === "boolean"
  ) {
    return Number(firstValue) - Number(secondValue);
  }

  return String(firstValue).localeCompare(
    String(secondValue),
    "en",
    {
      numeric: true,
      sensitivity: "base",
    }
  );
}

/* =========================================
   Main Data Table Component
========================================= */

export function DataTable<T>({
  data,
  columns,
  getRowId,

  caption,
  size = "md",
  striped = false,
  hoverable = true,
  bordered = true,
  stickyHeader = false,
  showHeader = true,
  showFooter = true,

  sortable = true,
  sort,
  defaultSort = null,
  onSortChange,
  manualSorting = false,

  selection,

  rowActions = [],
  actionsLabel = "Actions",

  bulkActions = [],

  isLoading = false,
  loadingConfig,

  emptyConfig,

  rowClick,
  getRowClassName,

  toolbar,
  footer,

  responsive = true,
  minTableWidth = 640,
  maxHeight,

  className,
  tableClassName,
  headerClassName,
  bodyClassName,
  footerClassName,
}: DataTableProps<T>) {
  /* =========================================
     Internal State
  ========================================= */

  const [internalSort, setInternalSort] =
    useState<DataTableSort | null>(
      defaultSort
    );

  const [
    internalSelectedIds,
    setInternalSelectedIds,
  ] = useState<DataTableRowId[]>(
    selection?.defaultSelectedIds ?? []
  );

  const [
    activeBulkAction,
    setActiveBulkAction,
  ] = useState<string | null>(null);

  /* =========================================
     Controlled and Uncontrolled State
  ========================================= */

  const isSortControlled =
    sort !== undefined;

  const currentSort = isSortControlled
    ? sort
    : internalSort;

  const isSelectionControlled =
    selection?.selectedIds !== undefined;

  const selectedIds = isSelectionControlled
    ? selection.selectedIds ?? []
    : internalSelectedIds;

  const showSelection =
    selection?.enabled ?? false;

  const showActions =
    rowActions.length > 0;

  /* =========================================
     Visible Columns
  ========================================= */

  const visibleColumns = useMemo(
    () =>
      columns.filter(
        (column) => !column.hidden
      ),
    [columns]
  );

  const columnCount = Math.max(
    1,
    visibleColumns.length +
      (showSelection ? 1 : 0) +
      (showActions ? 1 : 0)
  );

  /* =========================================
     Sorted Data
  ========================================= */

  const sortedData = useMemo(() => {
    if (
      !sortable ||
      !currentSort ||
      manualSorting
    ) {
      return data;
    }

    const column = visibleColumns.find(
      (item) =>
        item.id === currentSort.columnId
    );

    if (!column || !column.sortable) {
      return data;
    }

    const direction =
      currentSort.direction === "asc"
        ? 1
        : -1;

    return [...data].sort(
      (firstRow, secondRow) => {
        if (column.sortFn) {
          return (
            column.sortFn(
              firstRow,
              secondRow
            ) * direction
          );
        }

        const firstValue = getSortValue(
          firstRow,
          column
        );

        const secondValue = getSortValue(
          secondRow,
          column
        );

        // Keep missing values at the bottom.

        if (
          firstValue == null ||
          secondValue == null
        ) {
          return compareValues(
            firstValue,
            secondValue
          );
        }

        return (
          compareValues(
            firstValue,
            secondValue
          ) * direction
        );
      }
    );
  }, [
    data,
    visibleColumns,
    currentSort,
    sortable,
    manualSorting,
  ]);

  /* =========================================
     Sorting Handler
  ========================================= */

  function handleSortChange(
    columnId: string
  ) {
    if (!sortable) {
      return;
    }

    const column = visibleColumns.find(
      (item) => item.id === columnId
    );

    if (!column?.sortable) {
      return;
    }

    let nextSort: DataTableSort | null;

    if (
      currentSort?.columnId !== columnId
    ) {
      nextSort = {
        columnId,
        direction: "asc",
      };
    } else if (
      currentSort.direction === "asc"
    ) {
      nextSort = {
        columnId,
        direction: "desc",
      };
    } else {
      nextSort = null;
    }

    if (!isSortControlled) {
      setInternalSort(nextSort);
    }

    onSortChange?.(nextSort);
  }

  /* =========================================
     Selectable Rows
  ========================================= */

  const selectableRows = showSelection
    ? sortedData.filter(
        (row) =>
          selection?.isRowSelectable?.(
            row
          ) ?? true
      )
    : [];

  const selectableIds =
    selectableRows.map(getRowId);

  const selectedIdSet = new Set(
    selectedIds
  );

  const selectedRows =
    selectableRows.filter((row) =>
      selectedIdSet.has(getRowId(row))
    );

  const currentSelectedIds =
    selectedRows.map(getRowId);

  const selectedCount =
    currentSelectedIds.length;

  const allSelected =
    selectableIds.length > 0 &&
    selectableIds.every((id) =>
      selectedIdSet.has(id)
    );

  const someSelected =
    selectedCount > 0 && !allSelected;

  /* =========================================
     Update Selection
  ========================================= */

  function updateSelection(
    nextIds: DataTableRowId[]
  ) {
    const uniqueIds = [
      ...new Set(nextIds),
    ];

    if (!isSelectionControlled) {
      setInternalSelectedIds(uniqueIds);
    }

    selection?.onSelectionChange?.(
      uniqueIds
    );
  }

  /* =========================================
     Individual Row Selection
  ========================================= */

  function handleSelectRow(
    rowId: DataTableRowId,
    checked: boolean
  ) {
    if (
      !showSelection ||
      isLoading ||
      activeBulkAction !== null ||
      !selectableIds.includes(rowId)
    ) {
      return;
    }

    if (checked) {
      updateSelection([
        ...selectedIds,
        rowId,
      ]);
    } else {
      updateSelection(
        selectedIds.filter(
          (id) => id !== rowId
        )
      );
    }
  }

  /* =========================================
     Select All Rows
  ========================================= */

  function handleSelectAll(
    checked: boolean
  ) {
    if (
      !showSelection ||
      isLoading ||
      activeBulkAction !== null
    ) {
      return;
    }

    if (checked) {
      updateSelection([
        ...selectedIds,
        ...selectableIds,
      ]);
    } else {
      const visibleIdSet = new Set(
        selectableIds
      );

      updateSelection(
        selectedIds.filter(
          (id) => !visibleIdSet.has(id)
        )
      );
    }
  }

  function clearSelection() {
    updateSelection([]);
  }

  /* =========================================
     Bulk Actions
  ========================================= */

  async function handleBulkAction(
    action: DataTableBulkAction<T>
  ) {
    if (
      selectedCount === 0 ||
      activeBulkAction !== null ||
      isLoading
    ) {
      return;
    }

    const disabled =
      typeof action.disabled ===
      "function"
        ? action.disabled(selectedRows)
        : action.disabled ?? false;

    if (disabled) {
      return;
    }

    setActiveBulkAction(action.id);

    try {
      await action.onClick(
        selectedRows,
        currentSelectedIds
      );
    } catch {
      notify.error(
        "Unable to complete action",
        {
          description:
            "Please try again.",
        }
      );
    } finally {
      setActiveBulkAction(null);
    }
  }

  /* =========================================
     Main Render
  ========================================= */

  return (
    <div
      className={cn(
        "w-full min-w-0 overflow-hidden",
        "rounded-brand-lg bg-white",
        bordered &&
          "border border-border shadow-brand-sm",
        className
      )}
    >
      {/* Custom Toolbar */}

      {toolbar && (
        <div className="border-b border-border p-4 sm:p-5">
          {toolbar}
        </div>
      )}

      {/* Selection Toolbar */}

      {!isLoading &&
        showSelection &&
        selectedCount > 0 && (
          <div
            className={cn(
              "flex flex-wrap items-center",
              "justify-between gap-3",
              "border-b border-gold/30",
              "bg-blush/40 px-4 py-3"
            )}
          >
            <div className="flex flex-wrap items-center gap-3">
              {selection?.showSelectedCount !==
                false && (
                <p
                  role="status"
                  className="text-sm font-semibold text-burgundy"
                >
                  {selectedCount}{" "}
                  {selectedCount === 1
                    ? "record"
                    : "records"}{" "}
                  selected
                </p>
              )}

              <button
                type="button"
                onClick={clearSelection}
                disabled={
                  activeBulkAction !== null
                }
                className={cn(
                  "text-xs font-medium",
                  "text-text-secondary",
                  "underline-offset-4",
                  "hover:text-burgundy",
                  "hover:underline",
                  "disabled:cursor-not-allowed",
                  "disabled:opacity-50"
                )}
              >
                Clear Selection
              </button>
            </div>

            {/* Bulk Action Buttons */}

            {bulkActions.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {bulkActions.map(
                  (action) => {
                    const Icon =
                      action.icon;

                    const disabled =
                      typeof action.disabled ===
                      "function"
                        ? action.disabled(
                            selectedRows
                          )
                        : action.disabled ??
                          false;

                    return (
                      <Button
                        key={action.id}
                        size="sm"
                        variant={
                          action.variant ===
                          "danger"
                            ? "danger"
                            : action.variant ===
                                "primary"
                              ? "primary"
                              : "outline"
                        }
                        disabled={
                          disabled ||
                          activeBulkAction !==
                            null
                        }
                        isLoading={
                          activeBulkAction ===
                          action.id
                        }
                        onClick={() =>
                          void handleBulkAction(
                            action
                          )
                        }
                      >
                        {Icon && (
                          <Icon
                            size={15}
                            aria-hidden="true"
                          />
                        )}

                        {action.label}
                      </Button>
                    );
                  }
                )}
              </div>
            )}
          </div>
        )}

      {/* Loading State */}

      {isLoading ? (
        <TableSkeleton
          rows={loadingConfig?.rows ?? 5}
          columns={Math.max(
            1,
            visibleColumns.length
          )}
          showHeader={showHeader}
          showCheckbox={showSelection}
          showAvatar={
            loadingConfig?.showAvatar ??
            false
          }
          showActions={showActions}
          showToolbar={false}
          showPagination={false}
          className="rounded-none border-0 shadow-none"
        />
      ) : (
        /* Responsive Table Container */

        <div
          className={cn(
            "w-full min-w-0",
            responsive &&
              "overflow-x-auto",
            maxHeight !== undefined &&
              "overflow-y-auto"
          )}
          style={{
            maxHeight,
          }}
        >
          <table
            className={cn(
              "w-full border-collapse",
              "text-left text-sm",
              tableClassName
            )}
            style={{
              minWidth: responsive
                ? minTableWidth
                : undefined,
            }}
          >
            {caption && (
              <caption className="sr-only">
                {caption}
              </caption>
            )}

            {/* Table Header */}

            {showHeader && (
              <DataTableHeader
                columns={visibleColumns}
                size={size}
                sortable={sortable}
                sort={currentSort}
                onSortChange={
                  handleSortChange
                }
                showSelection={
                  showSelection
                }
                showSelectAll={
                  selection?.showSelectAll ??
                  true
                }
                allSelected={allSelected}
                someSelected={someSelected}
                selectionDisabled={
                  selectableIds.length ===
                    0 ||
                  activeBulkAction !== null
                }
                onSelectAll={
                  handleSelectAll
                }
                showActions={showActions}
                actionsLabel={actionsLabel}
                stickyHeader={stickyHeader}
                className={headerClassName}
              />
            )}

            {/* Table Body */}

            {sortedData.length > 0 ? (
              <DataTableBody
                data={sortedData}
                columns={visibleColumns}
                getRowId={getRowId}
                size={size}
                striped={striped}
                hoverable={hoverable}
                showSelection={
                  showSelection
                }
                selectedIds={selectedIds}
                onSelectRow={
                  handleSelectRow
                }
                isRowSelectable={
                    (row) =>
                      activeBulkAction === null &&
                      (selection?.isRowSelectable?.(
                        row
                      ) ?? true)
                  }
                rowActions={rowActions}
                rowClick={rowClick}
                getRowClassName={
                  getRowClassName
                }
                className={bodyClassName}
              />
            ) : (
              <tbody>
                <DataTableEmpty
                  colSpan={columnCount}
                  config={emptyConfig}
                />
              </tbody>
            )}
          </table>
        </div>
      )}

      {/* Table Footer */}

      {showFooter && (
        <div
          className={cn(
            "flex flex-wrap items-center",
            "justify-between gap-3",
            "border-t border-border",
            "px-4 py-3 sm:px-5",
            footerClassName
          )}
        >
          {footer ?? (
            <p className="text-xs text-text-muted sm:text-sm">
              {isLoading
                ? "Loading records..."
                : `Showing ${sortedData.length.toLocaleString(
                    "en-LK"
                  )} ${
                    sortedData.length === 1
                      ? "record"
                      : "records"
                  }`}
            </p>
          )}
        </div>
      )}
    </div>
  );
}