"use client";

import {
  useState,
  useMemo,
  useCallback,
} from "react";

import { usePagination } from "@/hooks/use-pagination";

import type {
  DataTableColumn,
  DataTableSort,
  DataTableSortValue,
} from "@/components/ui/data-table";

/* =========================================
   Table Pagination Hook Options
========================================= */

export interface UseTablePaginationOptions<T> {
  data: T[];

  columns: DataTableColumn<T>[];

  searchQuery?: string;

  searchFn?: (
    row: T,
    query: string
  ) => boolean;

  filterFn?: (
    row: T
  ) => boolean;

  defaultPageSize?: number;

  defaultSort?: DataTableSort | null;

  resetPageOnSortChange?: boolean;
}

/* =========================================
   Resolve Column Sort Value
========================================= */

function resolveSortValue<T>(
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

  return undefined;
}

/* =========================================
   Compare Sort Values
========================================= */

function compareValues(
  first: DataTableSortValue,
  second: DataTableSortValue
): number {
  if (
    typeof first === "number" &&
    typeof second === "number"
  ) {
    return first - second;
  }

  if (
    typeof first === "boolean" &&
    typeof second === "boolean"
  ) {
    return Number(first) - Number(second);
  }

  if (
    first instanceof Date &&
    second instanceof Date
  ) {
    return first.getTime() - second.getTime();
  }

  return String(first).localeCompare(
    String(second),
    "en-LK",
    {
      numeric: true,
      sensitivity: "base",
    }
  );
}

/* =========================================
   Reusable Table Pagination Hook
========================================= */

export function useTablePagination<T>({
  data,
  columns,

  searchQuery = "",
  searchFn,
  filterFn,

  defaultPageSize = 10,
  defaultSort = null,

  resetPageOnSortChange = true,
}: UseTablePaginationOptions<T>) {
  /* =========================================
     Sorting State
  ========================================= */

  const [sort, setSort] =
    useState<DataTableSort | null>(
      defaultSort
    );

  /* =========================================
     Search and Filter Records
  ========================================= */

  const filteredData = useMemo(() => {
    const query = searchQuery
      .trim()
      .toLowerCase();

    return data.filter((row) => {
      const matchesSearch =
        !query ||
        !searchFn ||
        searchFn(row, query);

      const matchesFilter =
        !filterFn ||
        filterFn(row);

      return (
        matchesSearch &&
        matchesFilter
      );
    });
  }, [
    data,
    searchQuery,
    searchFn,
    filterFn,
  ]);

  /* =========================================
     Sort Entire Filtered Dataset
  ========================================= */

  const sortedData = useMemo(() => {
    if (!sort) {
      return filteredData;
    }

    const column = columns.find(
      (item) =>
        item.id === sort.columnId
    );

    if (
      !column ||
      !column.sortable
    ) {
      return filteredData;
    }

    const direction =
      sort.direction === "asc"
        ? 1
        : -1;

    return [...filteredData].sort(
      (firstRow, secondRow) => {
        // Custom column sorting.

        if (column.sortFn) {
          return (
            column.sortFn(
              firstRow,
              secondRow
            ) * direction
          );
        }

        // Resolve column values.

        const first =
          resolveSortValue(
            firstRow,
            column
          );

        const second =
          resolveSortValue(
            secondRow,
            column
          );

        // Keep missing values at the end
        // in both sorting directions.

        const firstMissing =
          first === null ||
          first === undefined ||
          (
            typeof first === "number" &&
            Number.isNaN(first)
          ) ||
          (
            first instanceof Date &&
            Number.isNaN(first.getTime())
          );

        const secondMissing =
          second === null ||
          second === undefined ||
          (
            typeof second === "number" &&
            Number.isNaN(second)
          ) ||
          (
            second instanceof Date &&
            Number.isNaN(second.getTime())
          );

        if (
          firstMissing &&
          secondMissing
        ) {
          return 0;
        }

        if (firstMissing) {
          return 1;
        }

        if (secondMissing) {
          return -1;
        }

        return (
          compareValues(
            first,
            second
          ) * direction
        );
      }
    );
  }, [
    filteredData,
    columns,
    sort,
  ]);

  /* =========================================
     Paginate Sorted Records
  ========================================= */

  const pagination = usePagination({
    data: sortedData,

    mode: "client",

    defaultPage: 1,

    defaultPageSize,
  });

  const { setPage } = pagination;

  /* =========================================
     Handle Sorting Changes
  ========================================= */

  const handleSortChange = useCallback(
    (nextSort: DataTableSort | null) => {
      setSort(nextSort);

      if (resetPageOnSortChange) {
        setPage(1);
      }
    },
    [
      resetPageOnSortChange,
      setPage,
    ]
  );

  /* =========================================
     Reset Current Page
  ========================================= */

  const resetPage = useCallback(() => {
    setPage(1);
  }, [setPage]);

  /* =========================================
     Return Table State
  ========================================= */

  return {
    ...pagination,

    sort,

    setSort: handleSortChange,

    resetPage,

    originalData: data,

    filteredData,

    sortedData,

    originalCount: data.length,

    filteredCount: filteredData.length,

    isFiltered:
      filteredData.length !== data.length ||
      (
        Boolean(searchFn) &&
        searchQuery.trim().length > 0
      ),
  };
}