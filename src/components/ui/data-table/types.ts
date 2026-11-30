import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/* =========================================
   Basic Table Types
========================================= */

export type DataTableRowId = string | number;

export type DataTableAlignment =
  | "left"
  | "center"
  | "right";

export type DataTableSize =
  | "sm"
  | "md"
  | "lg";

export type DataTableSortDirection =
  | "asc"
  | "desc";

export type DataTableSortValue =
  | string
  | number
  | boolean
  | Date
  | null
  | undefined;

/* =========================================
   Sorting Configuration
========================================= */

export interface DataTableSort {
  columnId: string;
  direction: DataTableSortDirection;
}

/* =========================================
   Column Configuration
========================================= */

export interface DataTableColumn<T> {
  id: string;

  header: ReactNode;

  accessorKey?: keyof T;

  accessorFn?: (row: T) => unknown;

  cell?: (
    row: T,
    rowIndex: number
  ) => ReactNode;

  sortable?: boolean;

  sortValue?: (
    row: T
  ) => DataTableSortValue;

  sortFn?: (
    firstRow: T,
    secondRow: T
  ) => number;

  align?: DataTableAlignment;

  width?: string | number;

  minWidth?: string | number;

  maxWidth?: string | number;

  className?: string;

  headerClassName?: string;

  cellClassName?: string;

  hidden?: boolean;

  hideOnMobile?: boolean;
}

/* =========================================
   Row Selection
========================================= */

export interface DataTableSelectionConfig<T> {
  enabled: boolean;

  selectedIds?: DataTableRowId[];

  defaultSelectedIds?: DataTableRowId[];

  onSelectionChange?: (
    selectedIds: DataTableRowId[]
  ) => void;

  isRowSelectable?: (
    row: T
  ) => boolean;

  showSelectAll?: boolean;

  showSelectedCount?: boolean;
}

/* =========================================
   Row Action Types
========================================= */

export type DataTableActionVariant =
  | "default"
  | "primary"
  | "danger"
  | "success"
  | "warning";

export interface DataTableRowAction<T> {
  id: string;

  label: string;

  icon?: LucideIcon;

  variant?: DataTableActionVariant;

  onClick: (
    row: T
  ) => void | Promise<void>;

  disabled?:
    | boolean
    | ((row: T) => boolean);

  hidden?:
    | boolean
    | ((row: T) => boolean);

  className?: string;
}

/* =========================================
   Bulk Actions
========================================= */

export interface DataTableBulkAction<T> {
  id: string;

  label: string;

  icon?: LucideIcon;

  variant?: DataTableActionVariant;

  onClick: (
    selectedRows: T[],
    selectedIds: DataTableRowId[]
  ) => void | Promise<void>;

  disabled?:
    | boolean
    | ((selectedRows: T[]) => boolean);
}

/* =========================================
   Empty State Configuration
========================================= */

export interface DataTableEmptyConfig {
  title?: string;

  description?: string;

  icon?: LucideIcon;

  action?: ReactNode;

  isFiltered?: boolean;

  searchQuery?: string;

  onClearFilters?: () => void;
}

/* =========================================
   Loading Configuration
========================================= */

export interface DataTableLoadingConfig {
  rows?: number;

  showAvatar?: boolean;
}

/* =========================================
   Row Click Configuration
========================================= */

export interface DataTableRowClickConfig<T> {
  onClick: (
    row: T,
    rowIndex: number
  ) => void;

  isClickable?: (
    row: T
  ) => boolean;
}

/* =========================================
   Main Data Table Properties
========================================= */

export interface DataTableProps<T> {
  data: T[];

  columns: DataTableColumn<T>[];

  getRowId: (
    row: T
  ) => DataTableRowId;

  caption?: string;

  size?: DataTableSize;

  striped?: boolean;

  hoverable?: boolean;

  bordered?: boolean;

  stickyHeader?: boolean;

  showHeader?: boolean;

  showFooter?: boolean;

  /* Sorting */

  sortable?: boolean;

  sort?: DataTableSort | null;

  defaultSort?: DataTableSort | null;

  onSortChange?: (
    sort: DataTableSort | null
  ) => void;

  manualSorting?: boolean;

  /* Selection */

  selection?: DataTableSelectionConfig<T>;

  /* Row Actions */

  rowActions?: DataTableRowAction<T>[];

  actionsLabel?: string;

  /* Bulk Actions */

  bulkActions?: DataTableBulkAction<T>[];

  /* Loading State */

  isLoading?: boolean;

  loadingConfig?: DataTableLoadingConfig;

  /* Empty State */

  emptyConfig?: DataTableEmptyConfig;

  /* Row Interaction */

  rowClick?: DataTableRowClickConfig<T>;

  getRowClassName?: (
    row: T,
    rowIndex: number
  ) => string;

  /* Custom Content */

  toolbar?: ReactNode;

  footer?: ReactNode;

  /* Responsive Layout */

  responsive?: boolean;

  minTableWidth?: string | number;

  maxHeight?: string | number;

  /* Custom Styling */

  className?: string;

  tableClassName?: string;

  headerClassName?: string;

  bodyClassName?: string;

  footerClassName?: string;
}

/* =========================================
   Table Header Properties
========================================= */

export interface DataTableHeaderProps<T> {
  columns: DataTableColumn<T>[];

  size: DataTableSize;

  sortable: boolean;

  sort: DataTableSort | null;

  onSortChange: (
    columnId: string
  ) => void;

  showSelection: boolean;

  showSelectAll: boolean;

  allSelected: boolean;

  someSelected: boolean;

  selectionDisabled: boolean;

  onSelectAll: (
    checked: boolean
  ) => void;

  showActions: boolean;

  actionsLabel: string;

  stickyHeader?: boolean;

  className?: string;
}

/* =========================================
   Table Body Properties
========================================= */

export interface DataTableBodyProps<T> {
  data: T[];

  columns: DataTableColumn<T>[];

  getRowId: (
    row: T
  ) => DataTableRowId;

  size: DataTableSize;

  striped: boolean;

  hoverable: boolean;

  showSelection: boolean;

  selectedIds: DataTableRowId[];

  onSelectRow: (
    rowId: DataTableRowId,
    checked: boolean
  ) => void;

  isRowSelectable?: (
    row: T
  ) => boolean;

  rowActions?: DataTableRowAction<T>[];

  rowClick?: DataTableRowClickConfig<T>;

  getRowClassName?: (
    row: T,
    rowIndex: number
  ) => string;

  className?: string;
}

/* =========================================
   Selection Checkbox Properties
========================================= */

export interface DataTableSelectionProps {
  checked: boolean;

  indeterminate?: boolean;

  disabled?: boolean;

  label: string;

  onChange: (
    checked: boolean
  ) => void;

  className?: string;
}

/* =========================================
   Row Actions Properties
========================================= */

export interface DataTableRowActionsProps<T> {
  row: T;

  actions: DataTableRowAction<T>[];

  className?: string;
}

/* =========================================
   Empty State Properties
========================================= */

export interface DataTableEmptyProps {
  colSpan: number;

  config?: DataTableEmptyConfig;

  className?: string;
}