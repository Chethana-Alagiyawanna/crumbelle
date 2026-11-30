"use client";

import {
  useState,
  useMemo,
  useCallback,
} from "react";

import type {
  PaginationState,
  UsePaginationOptions,
  UsePaginationReturn,
} from "@/components/ui/pagination/types";

import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  normalizePositiveInteger,
  normalizePageSize,
  normalizeTotalItems,
  getTotalPages,
  clampPage,
  getPaginationMeta,
  getPageAfterSizeChange,
} from "@/components/ui/pagination/pagination-utils";

/* =========================================
   Reusable Pagination Hook
========================================= */

export function usePagination<T>({
  data = [],
  totalItems,
  mode = "client",

  page,
  pageSize,

  defaultPage = DEFAULT_PAGE,
  defaultPageSize = DEFAULT_PAGE_SIZE,

  onPageChange,
  onPageSizeChange,
  onPaginationChange,

  resetPageOnPageSizeChange = true,
}: UsePaginationOptions<T>): UsePaginationReturn<T> {
  /* =========================================
     Internal Pagination State
  ========================================= */

  const [internalPage, setInternalPage] =
    useState(() =>
      normalizePositiveInteger(
        defaultPage,
        DEFAULT_PAGE
      )
    );

  const [
    internalPageSize,
    setInternalPageSize,
  ] = useState(() =>
    normalizePageSize(defaultPageSize)
  );

  /* =========================================
     Controlled State Detection
  ========================================= */

  const isPageControlled =
    page !== undefined;

  const isPageSizeControlled =
    pageSize !== undefined;

  /* =========================================
     Resolve Current Values
  ========================================= */

  const resolvedPage =
    page ?? internalPage;

  const resolvedPageSize =
    normalizePageSize(
      pageSize ?? internalPageSize
    );

  /* =========================================
     Resolve Total Records
  ========================================= */

  const resolvedTotalItems =
    normalizeTotalItems(
      mode === "server"
        ? totalItems ?? data.length
        : data.length
    );

  /* =========================================
     Calculate Pagination Metadata
  ========================================= */

  const meta = useMemo(
    () =>
      getPaginationMeta(
        resolvedPage,
        resolvedPageSize,
        resolvedTotalItems
      ),
    [
      resolvedPage,
      resolvedPageSize,
      resolvedTotalItems,
    ]
  );

  /* =========================================
     Correct Uncontrolled Page Boundaries
  ========================================= */

  if (
    !isPageControlled &&
    internalPage !== meta.currentPage
  ) {
    setInternalPage(meta.currentPage);
  }

  /* =========================================
     Resolve Paginated Data
  ========================================= */

  const paginatedData = useMemo(() => {
    // Server-side data has already
    // been paginated by the backend.

    if (mode === "server") {
      return data;
    }

    // Client-side pagination.

    if (meta.isEmpty) {
      return [];
    }

    return data.slice(
      meta.offset,
      meta.endItem
    );
  }, [
    data,
    mode,
    meta.isEmpty,
    meta.offset,
    meta.endItem,
  ]);

  /* =========================================
     Update Pagination State
  ========================================= */

  const updatePagination = useCallback(
    (nextState: PaginationState) => {
      const nextPageSize =
        normalizePageSize(
          nextState.pageSize
        );

      const nextTotalPages =
        getTotalPages(
          resolvedTotalItems,
          nextPageSize
        );

      const nextPage = clampPage(
        nextState.page,
        nextTotalPages
      );

      const pageChanged =
        nextPage !== meta.currentPage;

      const pageSizeChanged =
        nextPageSize !== meta.pageSize;

      if (
        !pageChanged &&
        !pageSizeChanged
      ) {
        return;
      }

      // Update uncontrolled state.

      if (
        !isPageControlled &&
        pageChanged
      ) {
        setInternalPage(nextPage);
      }

      if (
        !isPageSizeControlled &&
        pageSizeChanged
      ) {
        setInternalPageSize(
          nextPageSize
        );
      }

      // Notify external consumers.

      if (pageChanged) {
        onPageChange?.(nextPage);
      }

      if (pageSizeChanged) {
        onPageSizeChange?.(
          nextPageSize
        );
      }

      onPaginationChange?.({
        page: nextPage,
        pageSize: nextPageSize,
      });
    },
    [
      resolvedTotalItems,
      meta.currentPage,
      meta.pageSize,
      isPageControlled,
      isPageSizeControlled,
      onPageChange,
      onPageSizeChange,
      onPaginationChange,
    ]
  );

  /* =========================================
     Change Current Page
  ========================================= */

  const setPage = useCallback(
    (nextPage: number) => {
      updatePagination({
        page: nextPage,
        pageSize: meta.pageSize,
      });
    },
    [
      updatePagination,
      meta.pageSize,
    ]
  );

  /* =========================================
     Change Page Size
  ========================================= */

  const setPageSize = useCallback(
    (nextPageSize: number) => {
      const normalizedPageSize =
        normalizePageSize(
          nextPageSize
        );

      if (
        normalizedPageSize ===
        meta.pageSize
      ) {
        return;
      }

      const nextPage =
        getPageAfterSizeChange(
          meta.currentPage,
          meta.pageSize,
          normalizedPageSize,
          resolvedTotalItems,
          resetPageOnPageSizeChange
        );

      updatePagination({
        page: nextPage,
        pageSize: normalizedPageSize,
      });
    },
    [
      meta.currentPage,
      meta.pageSize,
      resolvedTotalItems,
      resetPageOnPageSizeChange,
      updatePagination,
    ]
  );

  /* =========================================
     Navigate to Next Page
  ========================================= */

  const nextPage = useCallback(() => {
    if (!meta.hasNextPage) {
      return;
    }

    setPage(meta.currentPage + 1);
  }, [
    meta.hasNextPage,
    meta.currentPage,
    setPage,
  ]);

  /* =========================================
     Navigate to Previous Page
  ========================================= */

  const previousPage =
    useCallback(() => {
      if (!meta.hasPreviousPage) {
        return;
      }

      setPage(meta.currentPage - 1);
    }, [
      meta.hasPreviousPage,
      meta.currentPage,
      setPage,
    ]);

  /* =========================================
     Navigate to First Page
  ========================================= */

  const firstPage = useCallback(() => {
    setPage(DEFAULT_PAGE);
  }, [setPage]);

  /* =========================================
     Navigate to Last Page
  ========================================= */

  const lastPage = useCallback(() => {
    setPage(
      Math.max(1, meta.totalPages)
    );
  }, [
    meta.totalPages,
    setPage,
  ]);

  /* =========================================
     Reset Pagination
  ========================================= */

  const resetPagination =
    useCallback(() => {
      updatePagination({
        page: defaultPage,
        pageSize: defaultPageSize,
      });
    }, [
      defaultPage,
      defaultPageSize,
      updatePagination,
    ]);

  /* =========================================
     Return Pagination State and Actions
  ========================================= */

  return {
    ...meta,

    paginatedData,

    setPage,
    setPageSize,

    nextPage,
    previousPage,
    firstPage,
    lastPage,

    resetPagination,
  };
}