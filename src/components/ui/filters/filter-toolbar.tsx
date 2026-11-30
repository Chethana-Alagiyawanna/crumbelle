"use client";

import {
  SlidersHorizontal,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { SearchInput } from "./search-input";
import { SortSelect } from "./sort-select";
import { FilterSelect } from "./filter-select";
import { ActiveFilters } from "./active-filters";

import { cn } from "@/lib/utils";

import {
  formatFilterResultCount,
  getEmptyFilterValue,
} from "./filter-utils";

import type {
  FilterToolbarProps,
  FilterDefinition,
  FilterValue,
} from "./types";

/* =========================================
   Reusable Filter Toolbar
========================================= */

export function FilterToolbar({
  searchQuery = "",
  onSearchChange,
  searchPlaceholder = "Search records...",

  sortBy = "",
  sortOptions = [],
  onSortChange,

  filters = [],
  filterValues = {},
  onFilterChange,

  activeFilters = [],
  onRemoveFilter,
  onClearAll,
  onOpenFilters,

  totalItems,
  filteredItems,

  activeFilterCount,

  itemLabel = "records",
  singularItemLabel = "record",

  showSearch = true,
  showSort = true,
  showFilters = true,
  showActiveFilters = true,
  showResultCount = true,
  showClearAll = true,
  showMobileFilterButton = true,

  disabled = false,
  isLoading = false,
  responsive = true,

  size = "md",

  leadingContent,
  trailingContent,

  className,
}: FilterToolbarProps) {
  /* =========================================
     Component Configuration
  ========================================= */

  const isDisabled =
    disabled || isLoading;

  const filterCount =
    activeFilterCount ??
    activeFilters.length;

  const hasActiveFilters =
    filterCount > 0 ||
    activeFilters.length > 0;

  const hasSearch =
    searchQuery.trim().length > 0;

  const hasSort =
    sortBy !== "";

  const canClearAll =
    showClearAll &&
    typeof onClearAll === "function" &&
    (
      hasActiveFilters ||
      hasSearch ||
      hasSort
    );

  /* =========================================
     Visible Toolbar Filters
  ========================================= */

  const visibleFilters = filters.filter(
    (filter) =>
      !filter.hidden &&
      (
        filter.type === "select" ||
        filter.type === "multi-select" ||
        filter.type === "boolean" ||
        filter.type === "radio"
      )
  );

  /* =========================================
     Toolbar Visibility
  ========================================= */

  const canShowSearch =
    showSearch &&
    typeof onSearchChange === "function";

  const canShowSort =
    showSort &&
    sortOptions.length > 0 &&
    typeof onSortChange === "function";

  const canShowFilters =
    showFilters &&
    visibleFilters.length > 0 &&
    typeof onFilterChange === "function";

  const canShowMobileButton =
    showFilters &&
    showMobileFilterButton &&
    typeof onOpenFilters === "function";

  const canShowResultCount =
    showResultCount &&
    typeof totalItems === "number";

  /* =========================================
     Handle Filter Changes
  ========================================= */

  function handleFilterChange(
    definition: FilterDefinition,
    value: FilterValue
  ) {
    if (
      isDisabled ||
      definition.disabled
    ) {
      return;
    }

    onFilterChange?.(
      definition.id,
      value
    );
  }

  /* =========================================
     Render Individual Toolbar Filter
  ========================================= */

  function renderFilter(
    definition: FilterDefinition
  ) {
    const value =
      filterValues[definition.id] ??
      getEmptyFilterValue(definition);

    const filterDisabled =
      isDisabled ||
      Boolean(definition.disabled);

    const canClear =
      definition.clearable !== false &&
      !definition.required;

    /* Boolean Filter */

    if (definition.type === "boolean") {
      return (
        <FilterSelect
          label={definition.label}

          value={
            value === true
              ? "true"
              : value === false
                ? "false"
                : ""
          }

          options={[
            {
              label: "Yes",
              value: "true",
            },
            {
              label: "No",
              value: "false",
            },
          ]}

          onChange={(nextValue) =>
            handleFilterChange(
              definition,
              nextValue === "true"
                ? true
                : nextValue === "false"
                  ? false
                  : null
            )
          }

          placeholder={
            definition.placeholder ??
            definition.label
          }

          showLabel={false}

          clearable={canClear}

          disabled={filterDisabled}

          isLoading={isLoading}

          size={size}

          fullWidth
        />
      );
    }

    /* Single and Multiple Selection */

    const multiple =
      definition.type === "multi-select" ||
      definition.multiple === true;

    const selectedValue = multiple
      ? Array.isArray(value)
        ? value.map(String)
        : typeof value === "string" &&
            value !== ""
          ? [value]
          : []
      : typeof value === "string"
        ? value
        : "";

    return (
      <FilterSelect
        label={definition.label}

        value={selectedValue}

        options={
          definition.options ?? []
        }

        onChange={(nextValue) =>
          handleFilterChange(
            definition,
            nextValue
          )
        }

        placeholder={
          definition.placeholder ??
          definition.label
        }

        multiple={multiple}

        searchable={
          (definition.options?.length ?? 0) > 8
        }

        clearable={canClear}

        showLabel={false}

        showCount

        disabled={filterDisabled}

        isLoading={isLoading}

        size={size}

        fullWidth
      />
    );
  }

  /* =========================================
     Result Count
  ========================================= */

  const resultCountText =
    canShowResultCount
      ? formatFilterResultCount(
          filteredItems ?? totalItems ?? 0,
          totalItems ?? 0,
          itemLabel,
          singularItemLabel
        )
      : "";

  /* =========================================
     Render Filter Toolbar
  ========================================= */

  return (
    <section
      aria-label="Search and filter controls"

      aria-busy={isLoading}

      className={cn(
        "min-w-0 space-y-4",
        className
      )}
    >
      {/* Main Toolbar */}

      <div
        className={cn(
          "flex gap-3",

          responsive
            ? "flex-col xl:flex-row xl:items-center"
            : "flex-wrap items-center"
        )}
      >
        {/* Leading Content */}

        {leadingContent && (
          <div className="shrink-0">
            {leadingContent}
          </div>
        )}

        {/* Search Input */}

        {canShowSearch && (
          <div
            className={cn(
              "min-w-0 flex-1",

              responsive
                ? "w-full xl:min-w-[220px]"
                : "min-w-[200px]"
            )}
          >
            <SearchInput
              value={searchQuery}

              onChange={(value) =>
                onSearchChange?.(value)
              }

              placeholder={searchPlaceholder}

              showSearchIcon

              showClearButton

              disabled={isDisabled}

              isLoading={isLoading}

              size={size}

              fullWidth
            />
          </div>
        )}

        {/* Filter and Sort Controls */}

        <div
          className={cn(
            "flex flex-wrap items-center gap-3",

            responsive
              ? "w-full xl:w-auto"
              : "w-auto"
          )}
        >
          {/* Inline Desktop Filters */}

          {canShowFilters && (
            <div
              className={cn(
                "flex flex-wrap items-center gap-3",

                responsive &&
                  canShowMobileButton &&
                  "hidden lg:flex"
              )}
            >
              {visibleFilters.map(
                (definition) => (
                  <div
                    key={definition.id}
                    className="min-w-[140px] flex-1"
                  >
                    {renderFilter(definition)}
                  </div>
                )
              )}
            </div>
          )}

          {/* Sorting Selector */}

          {canShowSort && (
            <div
              className={cn(
                "min-w-0",

                responsive
                  ? "flex-1 sm:flex-none"
                  : "shrink-0"
              )}
            >
              <SortSelect
                value={sortBy}

                options={sortOptions}

                onChange={(value) =>
                  onSortChange?.(value)
                }

                label="Sort by"

                placeholder="Default order"

                showLabel={false}

                showIcon

                disabled={isDisabled}

                isLoading={isLoading}

                size={size}

                fullWidth
              />
            </div>
          )}

          {/* Advanced / Mobile Filter Button */}

          {canShowMobileButton && (
            <Button
              type="button"

              variant="outline"

              size={size}

              disabled={isDisabled}

              onClick={onOpenFilters}

              className="shrink-0"
            >
              <SlidersHorizontal
                size={17}
                aria-hidden="true"
              />

              Filters

              {filterCount > 0 && (
                <span
                  className={cn(
                    "inline-flex min-w-5",
                    "items-center justify-center",
                    "rounded-full bg-burgundy",
                    "px-1.5 py-0.5",
                    "text-xs font-semibold text-white"
                  )}
                >
                  {filterCount}
                </span>
              )}
            </Button>
          )}

          {/* Trailing Content */}

          {trailingContent && (
            <div className="shrink-0">
              {trailingContent}
            </div>
          )}

        </div>

      </div>

      {/* Active Filter Chips */}

      {showActiveFilters &&
        activeFilters.length > 0 &&
        onRemoveFilter && (
          <div className="rounded-brand-md border border-border-light bg-surface-muted/50 p-3">

            <ActiveFilters
              filters={activeFilters}

              onRemove={onRemoveFilter}

              showTitle={false}

              showCount={false}

              showClearAll={false}

              disabled={isDisabled}

              size={size}
            />

          </div>
        )}

      {/* Result Count and Clear All */}

      {(canShowResultCount ||
        canClearAll ||
        isLoading) && (
        <div className="flex flex-wrap items-center justify-between gap-2">

          <div
            role="status"

            aria-live="polite"

            aria-atomic="true"

            className="flex items-center gap-2 text-sm text-text-muted"
          >
            {isLoading && (
              <LoaderCircle
                size={15}
                className="animate-spin text-burgundy motion-reduce:animate-none"
                aria-hidden="true"
              />
            )}

            {isLoading
              ? "Updating results..."
              : resultCountText}

          </div>

          {canClearAll && (
            <Button
              type="button"

              variant="ghost"

              size="sm"

              disabled={isDisabled}

              onClick={onClearAll}

              className="h-auto px-2 py-1 text-xs text-burgundy"
            >
              Clear All
            </Button>
          )}

        </div>
      )}

    </section>
  );
}