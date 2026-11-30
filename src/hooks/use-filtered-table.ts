"use client";

import { useCallback } from "react";

import { useFilters } from "@/hooks/use-filters";
import { usePagination } from "@/hooks/use-pagination";

import type {
  UseFiltersOptions,
  FilterValue,
  FilterValues,
  ActiveFilter,
} from "@/components/ui/filters";

/* =========================================
   Integration Hook Interfaces
========================================= */

export interface UseFilteredTableOptions<T>
  extends UseFiltersOptions<T> {
  defaultPageSize?: number;
  resetPageOnFilterChange?: boolean;
  resetPageOnSearchChange?: boolean;
  resetPageOnSortChange?: boolean;
}

/* =========================================
   Reusable Filtered Table Hook
========================================= */

export function useFilteredTable<T>({
  defaultPageSize = 10,

  resetPageOnFilterChange = true,
  resetPageOnSearchChange = true,
  resetPageOnSortChange = true,

  ...filterOptions
}: UseFilteredTableOptions<T> = {}) {
  /* =========================================
     Search, Filters and Sorting
  ========================================= */

  const filters = useFilters<T>(
    filterOptions
  );

  /* =========================================
     Pagination

     Use the complete filtered and sorted
     dataset instead of the original data.
  ========================================= */

  const pagination = usePagination<T>({
    data: filters.sortedData,

    mode: "client",

    defaultPage: 1,

    defaultPageSize,
  });

  /* =========================================
     Reset Current Page
  ========================================= */

  const { setPage } = pagination;

const resetPage = useCallback(() => {
  setPage(1);
}, [setPage]);

  /* =========================================
     Search Handler
  ========================================= */

  function setSearchQuery(
    query: string
  ) {
    filters.setSearchQuery(query);

    if (resetPageOnSearchChange) {
      resetPage();
    }
  }

  /* =========================================
     Sorting Handler
  ========================================= */

  function setSortBy(
    sortBy: string
  ) {
    filters.setSortBy(sortBy);

    if (resetPageOnSortChange) {
      resetPage();
    }
  }

  /* =========================================
     Individual Filter Handler
  ========================================= */

  function setFilter(
    filterId: string,
    value: FilterValue
  ) {
    filters.setFilter(
      filterId,
      value
    );

    if (resetPageOnFilterChange) {
      resetPage();
    }
  }

  /* =========================================
     Multiple Filter Handler
  ========================================= */

  function setFilters(
    values: FilterValues
  ) {
    filters.setFilters(values);

    if (resetPageOnFilterChange) {
      resetPage();
    }
  }

  /* =========================================
     Remove Individual Filter
  ========================================= */

  function removeFilter(
    filterId: string
  ) {
    filters.removeFilter(filterId);

    if (resetPageOnFilterChange) {
      resetPage();
    }
  }

  /* =========================================
     Remove Active Filter Chip
  ========================================= */

  function removeActiveFilter(
    filter: ActiveFilter
  ) {
    filters.removeActiveFilter(filter);

    if (resetPageOnFilterChange) {
      resetPage();
    }
  }

  /* =========================================
     Clear Search
  ========================================= */

  function clearSearch() {
    filters.clearSearch();

    if (resetPageOnSearchChange) {
      resetPage();
    }
  }

  /* =========================================
     Clear Sorting
  ========================================= */

  function clearSort() {
    filters.clearSort();

    if (resetPageOnSortChange) {
      resetPage();
    }
  }

  /* =========================================
     Clear Filters
  ========================================= */

  function clearFilters() {
    filters.clearFilters();

    if (resetPageOnFilterChange) {
      resetPage();
    }
  }

  /* =========================================
     Clear All Search, Filters and Sorting
  ========================================= */

  function clearAll() {
    filters.clearAll();

    resetPage();
  }

  /* =========================================
     Reset Filters to Default Values
  ========================================= */

  function resetFilters() {
    filters.resetFilters();

    resetPage();
  }

  /* =========================================
     Reset Entire Table
  ========================================= */

  function resetAll() {
    filters.resetAll();

    pagination.resetPagination();
  }

  /* =========================================
     Result Information
  ========================================= */

  const hasResults =
    filters.filteredCount > 0;

  const hasOriginalData =
    filters.originalCount > 0;

  const hasNoResults =
    hasOriginalData &&
    !hasResults;

  const isEmpty =
    !hasOriginalData;

  /* =========================================
     Public Hook API
  ========================================= */

  return {
    ...filters,

    /* Override Filter Handlers */

    setSearchQuery,
    setSortBy,
    setFilter,
    setFilters,
    removeFilter,
    removeActiveFilter,
    clearSearch,
    clearSort,
    clearFilters,
    clearAll,
    resetFilters,
    resetAll,

    /* Pagination */

    pagination,

    currentPage:
      pagination.currentPage,

    pageSize:
      pagination.pageSize,

    totalPages:
      pagination.totalPages,

    totalItems:
      pagination.totalItems,

    startItem:
      pagination.startItem,

    endItem:
      pagination.endItem,

    paginatedData:
      pagination.paginatedData,

    setPage:
      pagination.setPage,

    setPageSize:
      pagination.setPageSize,

    nextPage:
      pagination.nextPage,

    previousPage:
      pagination.previousPage,

    firstPage:
      pagination.firstPage,

    lastPage:
      pagination.lastPage,

    resetPage,

    /* Result States */

    hasResults,
    hasOriginalData,
    hasNoResults,
    isEmpty,
  };
}