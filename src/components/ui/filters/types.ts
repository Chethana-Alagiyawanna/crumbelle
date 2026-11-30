import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react";

/* =========================================
   General Filter Types
========================================= */

export type FilterSize =
  | "sm"
  | "md"
  | "lg";

export type FilterVariant =
  | "default"
  | "outline"
  | "minimal";

export type FilterLayout =
  | "horizontal"
  | "vertical"
  | "grid";

export type FilterType =
  | "search"
  | "select"
  | "multi-select"
  | "checkbox"
  | "radio"
  | "date-range"
  | "price-range"
  | "number-range"
  | "boolean"
  | "custom";

export type SortDirection =
  | "asc"
  | "desc";

/* =========================================
   Range Types
========================================= */

export interface DateRange {
  from: string | null;
  to: string | null;
}

export interface NumberRange {
  min: number | null;
  max: number | null;
}

export type PriceRange = NumberRange;

/* =========================================
   Filter Values
========================================= */

export type FilterValue =
  | string
  | number
  | boolean
  | string[]
  | number[]
  | DateRange
  | NumberRange
  | null;

export type FilterValues =
  Record<string, FilterValue>;

/* =========================================
   Filter Option
========================================= */

export interface FilterOption {
  label: string;

  value: string;

  count?: number;

  disabled?: boolean;

  icon?: LucideIcon;

  description?: string;
}

/* =========================================
   Sorting Option
========================================= */

export interface SortOption {
  label: string;

  value: string;

  field?: string;

  direction?: SortDirection;

  disabled?: boolean;

  icon?: LucideIcon;
}

/* =========================================
   Filter Configuration
========================================= */

export interface FilterDefinition {
  id: string;

  label: string;

  type: FilterType;

  placeholder?: string;

  description?: string;

  icon?: LucideIcon;

  options?: FilterOption[];

  defaultValue?: FilterValue;

  disabled?: boolean;

  hidden?: boolean;

  required?: boolean;

  clearable?: boolean;

  multiple?: boolean;

  min?: number;

  max?: number;

  step?: number;

  minDate?: string;

  maxDate?: string;

  formatValue?: (
    value: FilterValue
  ) => string;
}

/* =========================================
   Filter Group
========================================= */

export interface FilterGroup {
  id: string;

  title: string;

  description?: string;

  icon?: LucideIcon;

  filters: FilterDefinition[];

  collapsible?: boolean;

  defaultExpanded?: boolean;
}

/* =========================================
   Active Filter
========================================= */

export interface ActiveFilter {
  id: string;

  filterId: string;

  label: string;

  displayValue: string;

  value: FilterValue;

  removable?: boolean;

  icon?: LucideIcon;
}

/* =========================================
   Combined Filter State
========================================= */

export interface FilterState {
  searchQuery: string;

  sortBy: string;

  values: FilterValues;
}

/* =========================================
   Search Input Properties
========================================= */

export interface SearchInputProps {
  value: string;

  onChange: (
    value: string
  ) => void;

  onSearch?: (
    value: string
  ) => void;

  onClear?: () => void;

  placeholder?: string;

  label?: string;

  debounceDelay?: number;

  minLength?: number;

  maxLength?: number;

  showSearchIcon?: boolean;

  showClearButton?: boolean;

  showSearchButton?: boolean;

  searchButtonText?: string;

  disabled?: boolean;

  isLoading?: boolean;

  autoFocus?: boolean;

  fullWidth?: boolean;

  size?: FilterSize;

  className?: string;
}

/* =========================================
   Sort Selector Properties
========================================= */

export interface SortSelectProps {
  value: string;

  options: SortOption[];

  onChange: (
    value: string
  ) => void;

  label?: string;

  placeholder?: string;

  showLabel?: boolean;

  showIcon?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  fullWidth?: boolean;

  size?: FilterSize;

  className?: string;
}

/* =========================================
   Filter Select Properties
========================================= */

export interface FilterSelectProps {
  value: string | string[];

  options: FilterOption[];

  onChange: (
    value: string | string[]
  ) => void;

  label?: string;

  placeholder?: string;

  description?: string;

  multiple?: boolean;

  clearable?: boolean;

  searchable?: boolean;

  showCount?: boolean;

  showLabel?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  fullWidth?: boolean;

  size?: FilterSize;

  className?: string;
}

/* =========================================
   Date Range Filter Properties
========================================= */

export interface DateRangePreset {
  label: string;

  value: DateRange;
}

export interface DateRangeFilterProps {
  value: DateRange;

  onChange: (
    value: DateRange
  ) => void;

  label?: string;

  fromLabel?: string;

  toLabel?: string;

  minDate?: string;

  maxDate?: string;

  presets?: DateRangePreset[];

  showPresets?: boolean;

  showClearButton?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  size?: FilterSize;

  className?: string;
}

/* =========================================
   Price Range Filter Properties
========================================= */

export interface PriceRangePreset {
  label: string;

  value: PriceRange;
}

export interface PriceRangeFilterProps {
  value: PriceRange;

  onChange: (
    value: PriceRange
  ) => void;

  min: number;

  max: number;

  step?: number;

  label?: string;

  minLabel?: string;

  maxLabel?: string;

  currency?: string;

  currencySymbol?: string;

  presets?: PriceRangePreset[];

  showSlider?: boolean;

  showInputs?: boolean;

  showPresets?: boolean;

  showClearButton?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  size?: FilterSize;

  className?: string;
}

/* =========================================
   Filter Chip Properties
========================================= */

export interface FilterChipProps {
  label: string;

  value?: string;

  icon?: LucideIcon;

  removable?: boolean;

  onRemove?: () => void;

  disabled?: boolean;

  size?: FilterSize;

  variant?: FilterVariant;

  className?: string;
}

/* =========================================
   Active Filters Properties
========================================= */

export interface ActiveFiltersProps {
  filters: ActiveFilter[];

  onRemove: (
    filter: ActiveFilter
  ) => void;

  onClearAll?: () => void;

  title?: string;

  clearAllLabel?: string;

  showTitle?: boolean;

  showCount?: boolean;

  showClearAll?: boolean;

  hideWhenEmpty?: boolean;

  disabled?: boolean;

  size?: FilterSize;

  className?: string;
}

/* =========================================
   Filter Panel Properties
========================================= */

export interface FilterPanelProps {
  groups: FilterGroup[];

  values: FilterValues;

  onChange: (
    filterId: string,
    value: FilterValue
  ) => void;

  onApply?: () => void;

  onReset?: () => void;

  onClearAll?: () => void;

  title?: string;

  description?: string;

  applyLabel?: string;

  resetLabel?: string;

  activeFilterCount?: number;

  showHeader?: boolean;

  showFooter?: boolean;

  showApplyButton?: boolean;

  showResetButton?: boolean;

  showActiveCount?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  layout?: FilterLayout;

  size?: FilterSize;

  renderCustomFilter?: (
    definition: FilterDefinition,
    value: FilterValue,
    onChange: (value: FilterValue) => void
  ) => ReactNode;

  className?: string;
}

/* =========================================
   Mobile Filter Drawer Properties
========================================= */

export interface FilterDrawerProps
  extends FilterPanelProps {
  isOpen: boolean;

  onClose: () => void;

  position?: "left" | "right";

  closeOnApply?: boolean;

  closeOnBackdrop?: boolean;

  closeOnEscape?: boolean;
}

/* =========================================
   Filter Toolbar Properties
========================================= */

export interface FilterToolbarProps {
  searchQuery?: string;

  onSearchChange?: (
    value: string
  ) => void;

  searchPlaceholder?: string;

  sortBy?: string;

  sortOptions?: SortOption[];

  onSortChange?: (
    value: string
  ) => void;

  filters?: FilterDefinition[];

  filterValues?: FilterValues;

  onFilterChange?: (
    filterId: string,
    value: FilterValue
  ) => void;

  activeFilters?: ActiveFilter[];

  onRemoveFilter?: (
    filter: ActiveFilter
  ) => void;

  onClearAll?: () => void;

  onOpenFilters?: () => void;

  totalItems?: number;

  filteredItems?: number;

  activeFilterCount?: number;

  itemLabel?: string;

  singularItemLabel?: string;

  showSearch?: boolean;

  showSort?: boolean;

  showFilters?: boolean;

  showActiveFilters?: boolean;

  showResultCount?: boolean;

  showClearAll?: boolean;

  showMobileFilterButton?: boolean;

  disabled?: boolean;

  isLoading?: boolean;

  responsive?: boolean;

  size?: FilterSize;

  leadingContent?: ReactNode;

  trailingContent?: ReactNode;

  className?: string;
}

/* =========================================
   useFilters Hook Options
========================================= */

export interface UseFiltersOptions<T> {
  data?: T[];

  definitions?: FilterDefinition[];

  defaultValues?: FilterValues;

  defaultSearchQuery?: string;

  defaultSortBy?: string;

  searchFn?: (
    row: T,
    query: string
  ) => boolean;

  filterFn?: (
    row: T,
    values: FilterValues
  ) => boolean;

  sortFn?: (
    firstRow: T,
    secondRow: T,
    sortBy: string
  ) => number;

  onChange?: (
    state: FilterState
  ) => void;
}

/* =========================================
   useFilters Hook Return Type
========================================= */

export interface UseFiltersReturn<T> {
  searchQuery: string;

  sortBy: string;

  values: FilterValues;

  filteredData: T[];

  sortedData: T[];

  originalCount: number;

  filteredCount: number;

  activeFilters: ActiveFilter[];

  activeFilterCount: number;

  isFiltered: boolean;

  hasSearch: boolean;

  hasSort: boolean;

  setSearchQuery: (
    query: string
  ) => void;

  setSortBy: (
    value: string
  ) => void;

  setFilter: (
    filterId: string,
    value: FilterValue
  ) => void;

  setFilters: (
    values: FilterValues
  ) => void;

  getFilter: (
    filterId: string
  ) => FilterValue;

  removeFilter: (
    filterId: string
  ) => void;

  removeActiveFilter: (
    filter: ActiveFilter
  ) => void;

  clearSearch: () => void;

  clearSort: () => void;

  clearFilters: () => void;

  clearAll: () => void;

  resetFilters: () => void;

  resetAll: () => void;
}