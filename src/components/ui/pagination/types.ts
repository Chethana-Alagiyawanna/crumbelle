import type { ReactNode } from "react";

/* =========================================
   Pagination Basic Types
========================================= */

export type PaginationSize =
  | "sm"
  | "md"
  | "lg";

export type PaginationVariant =
  | "default"
  | "outline"
  | "minimal";

export type PaginationAlignment =
  | "left"
  | "center"
  | "right"
  | "between";

export type PaginationMode =
  | "client"
  | "server";

export type PaginationItem =
  | number
  | "start-ellipsis"
  | "end-ellipsis";

/* =========================================
   Pagination State
========================================= */

export interface PaginationState {
  page: number;
  pageSize: number;
}

/* =========================================
   Pagination Calculated Information
========================================= */

export interface PaginationMeta {
  currentPage: number;

  pageSize: number;

  totalItems: number;

  totalPages: number;

  startItem: number;

  endItem: number;

  offset: number;

  hasPreviousPage: boolean;

  hasNextPage: boolean;

  isFirstPage: boolean;

  isLastPage: boolean;

  isEmpty: boolean;
}

/* =========================================
   Page Size Option
========================================= */

export interface PaginationPageSizeOption {
  label: string;

  value: number;

  disabled?: boolean;
}

/* =========================================
   Pagination Range Configuration
========================================= */

export interface PaginationRangeOptions {
  currentPage: number;

  totalPages: number;

  siblingCount?: number;

  boundaryCount?: number;
}

/* =========================================
   Pagination Hook Options
========================================= */

export interface UsePaginationOptions<T> {
  data?: T[];

  totalItems?: number;

  mode?: PaginationMode;

  page?: number;

  pageSize?: number;

  defaultPage?: number;

  defaultPageSize?: number;

  onPageChange?: (
    page: number
  ) => void;

  onPageSizeChange?: (
    pageSize: number
  ) => void;

  onPaginationChange?: (
    state: PaginationState
  ) => void;

  resetPageOnPageSizeChange?: boolean;
}

/* =========================================
   Pagination Hook Return Type
========================================= */

export interface UsePaginationReturn<T>
  extends PaginationMeta {
  paginatedData: T[];

  setPage: (
    page: number
  ) => void;

  setPageSize: (
    pageSize: number
  ) => void;

  nextPage: () => void;

  previousPage: () => void;

  firstPage: () => void;

  lastPage: () => void;

  resetPagination: () => void;
}

/* =========================================
   Pagination Navigation Props
========================================= */

export interface PaginationNavigationProps {
  currentPage: number;

  totalPages: number;

  onPageChange: (
    page: number
  ) => void;

  siblingCount?: number;

  boundaryCount?: number;

  showFirstLast?: boolean;

  showPreviousNext?: boolean;

  showPageNumbers?: boolean;

  showNavigationLabels?: boolean;

  compact?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  size?: PaginationSize;

  variant?: PaginationVariant;

  className?: string;
}

/* =========================================
   Pagination Page Size Props
========================================= */

export interface PaginationPageSizeProps {
  pageSize: number;

  options?: (
    number | PaginationPageSizeOption
  )[];

  onPageSizeChange: (
    pageSize: number
  ) => void;

  label?: string;

  showLabel?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  size?: PaginationSize;

  className?: string;
}

/* =========================================
   Pagination Information Props
========================================= */

export interface PaginationInfoProps {
  currentPage: number;

  pageSize: number;

  totalItems: number;

  itemLabel?: string;

  singularItemLabel?: string;

  showTotal?: boolean;

  showRange?: boolean;

  emptyMessage?: string;

  isLoading?: boolean;

  className?: string;
}

/* =========================================
   Main Pagination Component Props
========================================= */

export interface PaginationProps {
  currentPage: number;

  pageSize: number;

  totalItems: number;

  onPageChange: (
    page: number
  ) => void;

  onPageSizeChange?: (
    pageSize: number
  ) => void;

  pageSizeOptions?: (
    number | PaginationPageSizeOption
  )[];

  siblingCount?: number;

  boundaryCount?: number;

  showFirstLast?: boolean;

  showPreviousNext?: boolean;

  showPageNumbers?: boolean;

  showNavigationLabels?: boolean;

  showPageSize?: boolean;

  showInfo?: boolean;

  showTotal?: boolean;

  showRange?: boolean;

  hideOnSinglePage?: boolean;

  responsive?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  itemLabel?: string;

  singularItemLabel?: string;

  pageSizeLabel?: string;

  emptyMessage?: string;

  size?: PaginationSize;

  variant?: PaginationVariant;

  align?: PaginationAlignment;

  bordered?: boolean;

  leadingContent?: ReactNode;

  trailingContent?: ReactNode;

  className?: string;

  navigationClassName?: string;

  infoClassName?: string;

  pageSizeClassName?: string;
}