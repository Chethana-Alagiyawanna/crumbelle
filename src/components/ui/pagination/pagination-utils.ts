import type {
    PaginationMeta,
    PaginationItem,
    PaginationRangeOptions,
    PaginationPageSizeOption,
  } from "./types";
  
  /* =========================================
     Default Pagination Configuration
  ========================================= */
  
  export const DEFAULT_PAGE = 1;
  
  export const DEFAULT_PAGE_SIZE = 10;
  
  export const DEFAULT_PAGE_SIZE_OPTIONS = [
    5, 10, 20, 25, 50, 100,
  ];
  
  export const DEFAULT_SIBLING_COUNT = 1;
  
  export const DEFAULT_BOUNDARY_COUNT = 1;
  
  /* =========================================
     Normalize Positive Integer
  ========================================= */
  
  export function normalizePositiveInteger(
    value: number,
    fallback = 1
  ): number {
    if (!Number.isFinite(value) || value < 1) {
      return fallback;
    }
  
    return Math.min(
      Math.floor(value),
      Number.MAX_SAFE_INTEGER
    );
  }
  
  /* =========================================
     Normalize Total Items
  ========================================= */
  
  export function normalizeTotalItems(
    totalItems: number
  ): number {
    if (
      !Number.isFinite(totalItems) ||
      totalItems < 0
    ) {
      return 0;
    }
  
    return Math.min(
      Math.floor(totalItems),
      Number.MAX_SAFE_INTEGER
    );
  }
  
  /* =========================================
     Normalize Page Size
  ========================================= */
  
  export function normalizePageSize(
    pageSize: number
  ): number {
    return normalizePositiveInteger(
      pageSize,
      DEFAULT_PAGE_SIZE
    );
  }
  
  /* =========================================
     Calculate Total Pages
  ========================================= */
  
  export function getTotalPages(
    totalItems: number,
    pageSize: number
  ): number {
    const safeTotal =
      normalizeTotalItems(totalItems);
  
    const safePageSize =
      normalizePageSize(pageSize);
  
    return Math.ceil(
      safeTotal / safePageSize
    );
  }
  
  /* =========================================
     Clamp Current Page
  ========================================= */
  
  export function clampPage(
    page: number,
    totalPages: number
  ): number {
    const safePage =
      normalizePositiveInteger(
        page,
        DEFAULT_PAGE
      );
  
    const safeTotalPages = Math.max(
      1,
      normalizeTotalItems(totalPages)
    );
  
    return Math.min(
      safePage,
      safeTotalPages
    );
  }
  
  /* =========================================
     Calculate Record Offset
  ========================================= */
  
  export function getPaginationOffset(
    page: number,
    pageSize: number
  ): number {
    const safePage =
      normalizePositiveInteger(page);
  
    const safePageSize =
      normalizePageSize(pageSize);
  
    return Math.min(
      (safePage - 1) * safePageSize,
      Number.MAX_SAFE_INTEGER
    );
  }
  
  /* =========================================
     Calculate Pagination Metadata
  ========================================= */
  
  export function getPaginationMeta(
    page: number,
    pageSize: number,
    totalItems: number
  ): PaginationMeta {
    const safeTotalItems =
      normalizeTotalItems(totalItems);
  
    const safePageSize =
      normalizePageSize(pageSize);
  
    const totalPages = getTotalPages(
      safeTotalItems,
      safePageSize
    );
  
    const currentPage = clampPage(
      page,
      totalPages
    );
  
    const isEmpty =
      safeTotalItems === 0;
  
    const offset = isEmpty
      ? 0
      : getPaginationOffset(
          currentPage,
          safePageSize
        );
  
    const startItem = isEmpty
      ? 0
      : offset + 1;
  
    const endItem = isEmpty
      ? 0
      : Math.min(
          offset + safePageSize,
          safeTotalItems
        );
  
    return {
      currentPage,
  
      pageSize: safePageSize,
  
      totalItems: safeTotalItems,
  
      totalPages,
  
      startItem,
  
      endItem,
  
      offset,
  
      hasPreviousPage:
        !isEmpty && currentPage > 1,
  
      hasNextPage:
        !isEmpty &&
        currentPage < totalPages,
  
      isFirstPage:
        currentPage === 1,
  
      isLastPage:
        isEmpty ||
        currentPage === totalPages,
  
      isEmpty,
    };
  }
  
  /* =========================================
     Generate Numeric Range
  ========================================= */
  
  function createRange(
    start: number,
    end: number
  ): number[] {
    if (end < start) {
      return [];
    }
  
    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index
    );
  }
  
  /* =========================================
     Normalize Navigation Count
  ========================================= */
  
  function normalizeNavigationCount(
    value: number,
    fallback: number,
    minimum = 0
  ): number {
    if (!Number.isFinite(value)) {
      return fallback;
    }
  
    return Math.min(
      10,
      Math.max(
        minimum,
        Math.floor(value)
      )
    );
  }
  
  /* =========================================
     Generate Pagination Range
  ========================================= */
  
  export function getPaginationRange({
    currentPage,
    totalPages,
    siblingCount = DEFAULT_SIBLING_COUNT,
    boundaryCount = DEFAULT_BOUNDARY_COUNT,
  }: PaginationRangeOptions): PaginationItem[] {
    const safeTotalPages =
      normalizeTotalItems(totalPages);
  
    if (safeTotalPages === 0) {
      return [];
    }
  
    const safeCurrentPage = clampPage(
      currentPage,
      safeTotalPages
    );
  
    const safeSiblingCount =
      normalizeNavigationCount(
        siblingCount,
        DEFAULT_SIBLING_COUNT
      );
  
    const safeBoundaryCount =
      normalizeNavigationCount(
        boundaryCount,
        DEFAULT_BOUNDARY_COUNT,
        1
      );
  
    const maximumVisibleItems =
      safeBoundaryCount * 2 +
      safeSiblingCount * 2 +
      3;
  
    // Display every page when the
    // total page count is small.
  
    if (
      safeTotalPages <=
      maximumVisibleItems
    ) {
      return createRange(
        1,
        safeTotalPages
      );
    }
  
    // Pages displayed at the beginning.
  
    const startPages = createRange(
      1,
      safeBoundaryCount
    );
  
    // Pages displayed at the end.
  
    const endPages = createRange(
      safeTotalPages -
        safeBoundaryCount +
        1,
      safeTotalPages
    );
  
    // Pages surrounding the current page.
  
    const siblingsStart = Math.max(
      Math.min(
        safeCurrentPage -
          safeSiblingCount,
  
        safeTotalPages -
          safeBoundaryCount -
          safeSiblingCount * 2 -
          1
      ),
  
      safeBoundaryCount + 2
    );
  
    const siblingsEnd = Math.min(
      Math.max(
        safeCurrentPage +
          safeSiblingCount,
  
        safeBoundaryCount +
          safeSiblingCount * 2 +
          2
      ),
  
      safeTotalPages -
        safeBoundaryCount -
        1
    );
  
    const items: PaginationItem[] = [
      ...startPages,
    ];
  
    // Starting ellipsis.
  
    if (
      siblingsStart >
      safeBoundaryCount + 2
    ) {
      items.push("start-ellipsis");
    } else {
      items.push(
        safeBoundaryCount + 1
      );
    }
  
    // Current page and sibling pages.
  
    items.push(
      ...createRange(
        siblingsStart,
        siblingsEnd
      )
    );
  
    // Ending ellipsis.
  
    if (
      siblingsEnd <
      safeTotalPages -
        safeBoundaryCount -
        1
    ) {
      items.push("end-ellipsis");
    } else {
      items.push(
        safeTotalPages -
          safeBoundaryCount
      );
    }
  
    items.push(...endPages);
  
    return items;
  }
  
  /* =========================================
     Client-Side Data Pagination
  ========================================= */
  
  export function paginateData<T>(
    data: T[],
    page: number,
    pageSize: number
  ): T[] {
    const meta = getPaginationMeta(
      page,
      pageSize,
      data.length
    );
  
    if (meta.isEmpty) {
      return [];
    }
  
    return data.slice(
      meta.offset,
      meta.endItem
    );
  }
  
  /* =========================================
     Normalize Page Size Options
  ========================================= */
  
  export function normalizePageSizeOptions(
    options: (
      number | PaginationPageSizeOption
    )[] = DEFAULT_PAGE_SIZE_OPTIONS
  ): PaginationPageSizeOption[] {
    const normalizedOptions =
      new Map<
        number,
        PaginationPageSizeOption
      >();
  
    for (const option of options) {
      const value =
        typeof option === "number"
          ? option
          : option.value;
  
      if (
        !Number.isSafeInteger(value) ||
        value < 1
      ) {
        continue;
      }
  
      if (normalizedOptions.has(value)) {
        continue;
      }
  
      normalizedOptions.set(value, {
        value,
  
        label:
          typeof option === "number"
            ? String(value)
            : option.label,
  
        disabled:
          typeof option === "number"
            ? false
            : option.disabled,
      });
    }
  
    if (normalizedOptions.size === 0) {
      return DEFAULT_PAGE_SIZE_OPTIONS.map(
        (value) => ({
          label: String(value),
          value,
        })
      );
    }
  
    return Array.from(
      normalizedOptions.values()
    ).sort(
      (first, second) =>
        first.value - second.value
    );
  }
  
  /* =========================================
     Calculate Page After Size Change
  ========================================= */
  
  export function getPageAfterSizeChange(
    currentPage: number,
    currentPageSize: number,
    newPageSize: number,
    totalItems: number,
    resetToFirstPage = true
  ): number {
    if (resetToFirstPage) {
      return DEFAULT_PAGE;
    }
  
    const currentMeta = getPaginationMeta(
      currentPage,
      currentPageSize,
      totalItems
    );
  
    const safeNewPageSize =
      normalizePageSize(newPageSize);
  
    const newPage =
      Math.floor(
        currentMeta.offset /
          safeNewPageSize
      ) + 1;
  
    const newTotalPages =
      getTotalPages(
        totalItems,
        safeNewPageSize
      );
  
    return clampPage(
      newPage,
      newTotalPages
    );
  }
  
  /* =========================================
     Format Pagination Information
  ========================================= */
  
  export function formatPaginationInfo(
    meta: PaginationMeta,
    itemLabel = "records",
    singularItemLabel = "record"
  ): string {
    const formatter =
      new Intl.NumberFormat("en-LK");
  
    if (meta.isEmpty) {
      return `Showing 0 ${itemLabel}`;
    }
  
    const label =
      meta.totalItems === 1
        ? singularItemLabel
        : itemLabel;
  
    const start = formatter.format(
      meta.startItem
    );
  
    const end = formatter.format(
      meta.endItem
    );
  
    const total = formatter.format(
      meta.totalItems
    );
  
    const range =
      meta.startItem === meta.endItem
        ? start
        : `${start}–${end}`;
  
    return `Showing ${range} of ${total} ${label}`;
  }