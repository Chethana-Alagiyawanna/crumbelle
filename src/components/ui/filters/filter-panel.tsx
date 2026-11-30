"use client";

import { useState } from "react";

import {
  SlidersHorizontal,
  ChevronDown,
  RotateCcw,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Radio } from "@/components/ui/radio";

import { SearchInput } from "./search-input";
import { FilterSelect } from "./filter-select";
import { DateRangeFilter } from "./date-range-filter";
import { PriceRangeFilter } from "./price-range-filter";

import { cn } from "@/lib/utils";

import {
  EMPTY_DATE_RANGE,
  EMPTY_PRICE_RANGE,
  isDateRange,
  isNumberRange,
  toggleFilterOption,
  getEmptyFilterValue,
} from "./filter-utils";

import type {
  FilterPanelProps,
  FilterDefinition,
  FilterValue,
  FilterGroup,
  FilterLayout,
} from "./types";

/* =========================================
   Filter Layout Classes
========================================= */

const layoutClasses: Record<
  FilterLayout,
  string
> = {
  vertical: "flex flex-col gap-4",

  horizontal:
    "flex flex-wrap items-start gap-4",

  grid:
    "grid grid-cols-1 gap-4 md:grid-cols-2",
};

/* =========================================
   Reusable Filter Panel
========================================= */

export function FilterPanel({
  groups,
  values,
  onChange,

  onApply,
  onReset,
  onClearAll,

  title = "Filters",
  description,

  applyLabel = "Apply Filters",
  resetLabel = "Reset",

  activeFilterCount = 0,

  showHeader = true,
  showFooter = true,
  showApplyButton = true,
  showResetButton = true,
  showActiveCount = true,

  disabled = false,
  isLoading = false,

  layout = "vertical",
  size = "md",

  renderCustomFilter,

  className,
}: FilterPanelProps) {
  /* =========================================
     Expanded Filter Groups
  ========================================= */

  const [expandedGroups, setExpandedGroups] =
    useState<Record<string, boolean>>({});

  const isDisabled =
    disabled || isLoading;

  /* =========================================
     Visible Filter Groups
  ========================================= */

  const visibleGroups = groups
    .map((group) => ({
      ...group,

      filters: group.filters.filter(
        (filter) => !filter.hidden
      ),
    }))
    .filter(
      (group) => group.filters.length > 0
    );

  /* =========================================
     Group Expansion
  ========================================= */

  function isGroupExpanded(
    group: FilterGroup
  ): boolean {
    if (!group.collapsible) {
      return true;
    }

    return (
      expandedGroups[group.id] ??
      group.defaultExpanded ??
      true
    );
  }

  function toggleGroup(
    group: FilterGroup
  ) {
    setExpandedGroups((previous) => ({
      ...previous,

      [group.id]:
        !(
          previous[group.id] ??
          group.defaultExpanded ??
          true
        ),
    }));
  }

  /* =========================================
     Update Filter Value
  ========================================= */

  function updateFilter(
    definition: FilterDefinition,
    value: FilterValue
  ) {
    if (
      isDisabled ||
      definition.disabled
    ) {
      return;
    }

    onChange(
      definition.id,
      value
    );
  }

  /* =========================================
     Render Individual Filter
  ========================================= */

  function renderFilter(
    definition: FilterDefinition
  ) {
    const value =
      values[definition.id] ??
      getEmptyFilterValue(definition);

    const filterDisabled =
      isDisabled ||
      Boolean(definition.disabled);

    const canClear =
      definition.clearable !== false &&
      !definition.required;

    const handleChange = (
      nextValue: FilterValue
    ) => {
      updateFilter(
        definition,
        nextValue
      );
    };

    switch (definition.type) {
      /* =====================================
         Search Filter
      ===================================== */

      case "search":
        return (
          <SearchInput
            label={definition.label}

            value={
              typeof value === "string"
                ? value
                : ""
            }

            onChange={handleChange}

            placeholder={
              definition.placeholder ??
              "Search..."
            }

            showClearButton={canClear}

            disabled={filterDisabled}

            isLoading={isLoading}

            size={size}

            fullWidth
          />
        );

      /* =====================================
         Single and Multiple Selection
      ===================================== */

      case "select":
      case "multi-select": {
        const multiple =
          definition.type ===
            "multi-select" ||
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

            description={
              definition.description
            }

            value={selectedValue}

            options={
              definition.options ?? []
            }

            onChange={handleChange}

            placeholder={
              definition.placeholder ??
              "All options"
            }

            multiple={multiple}

            searchable={
              (definition.options?.length ??
                0) > 8
            }

            clearable={canClear}

            showCount

            disabled={filterDisabled}

            isLoading={isLoading}

            size={size}

            fullWidth
          />
        );
      }

      /* =====================================
         Checkbox Filters
      ===================================== */

      case "checkbox": {
        if (!definition.options?.length) {
          return (
            <Checkbox
              label={definition.label}

              description={
                definition.description
              }

              checked={value === true}

              disabled={filterDisabled}

              onChange={(event) =>
                handleChange(
                  event.target.checked
                    ? true
                    : null
                )
              }
            />
          );
        }

        const selectedValues =
          Array.isArray(value)
            ? value.map(String)
            : [];

        return (
          <fieldset className="min-w-0 space-y-3">

            <legend className="text-sm font-medium text-text-primary">
              {definition.label}
            </legend>

            {definition.description && (
              <p className="text-xs text-text-muted">
                {definition.description}
              </p>
            )}

            <div className="space-y-3">

              {definition.options.map(
                (option) => (
                  <Checkbox
                    key={option.value}

                    checked={
                      selectedValues.includes(
                        option.value
                      )
                    }

                    disabled={
                      filterDisabled ||
                      option.disabled
                    }

                    onChange={() => {
                      const nextValues =
                        toggleFilterOption(
                          selectedValues,
                          option.value
                        );

                      if (
                        definition.required &&
                        nextValues.length === 0
                      ) {
                        return;
                      }

                      handleChange(nextValues);
                    }}

                    label={
                      <span className="flex flex-wrap items-center gap-2">

                        {option.icon && (
                          <option.icon
                            size={15}
                            aria-hidden="true"
                          />
                        )}

                        <span>
                          {option.label}
                        </span>

                        {typeof option.count ===
                          "number" && (
                            <span className="text-xs text-text-muted">
                              ({option.count})
                            </span>
                          )}

                      </span>
                    }

                    description={
                      option.description
                    }
                  />
                )
              )}

            </div>

          </fieldset>
        );
      }

      /* =====================================
         Radio Filters
      ===================================== */

      case "radio":
        return (
          <fieldset className="min-w-0 space-y-3">

            <legend className="text-sm font-medium text-text-primary">
              {definition.label}
            </legend>

            {definition.description && (
              <p className="text-xs text-text-muted">
                {definition.description}
              </p>
            )}

            {canClear && (
              <Radio
                name={definition.id}

                label="All"

                value=""

                checked={
                  value === "" ||
                  value === null
                }

                disabled={filterDisabled}

                onChange={() =>
                  handleChange("")
                }
              />
            )}

            {(definition.options ?? []).map(
              (option) => (
                <Radio
                  key={option.value}

                  name={definition.id}

                  label={
                    typeof option.count ===
                    "number"
                      ? `${option.label} (${option.count})`
                      : option.label
                  }

                  value={option.value}

                  checked={
                    value === option.value
                  }

                  description={
                    option.description
                  }

                  disabled={
                    filterDisabled ||
                    option.disabled
                  }

                  onChange={() =>
                    handleChange(option.value)
                  }
                />
              )
            )}

          </fieldset>
        );

      /* =====================================
         Date Range Filter
      ===================================== */

      case "date-range":
        return (
          <DateRangeFilter
            label={definition.label}

            value={
              isDateRange(value)
                ? value
                : EMPTY_DATE_RANGE
            }

            onChange={handleChange}

            minDate={definition.minDate}

            maxDate={definition.maxDate}

            showClearButton={canClear}

            disabled={filterDisabled}

            isLoading={isLoading}

            size={size}
          />
        );

      /* =====================================
         Price Range Filter
      ===================================== */

      case "price-range":
        return (
          <PriceRangeFilter
            label={definition.label}

            value={
              isNumberRange(value)
                ? value
                : EMPTY_PRICE_RANGE
            }

            onChange={handleChange}

            min={definition.min ?? 0}

            max={definition.max ?? 50000}

            step={definition.step ?? 100}

            showClearButton={canClear}

            disabled={filterDisabled}

            isLoading={isLoading}

            size={size}
          />
        );

      /* =====================================
         Number Range Filter
      ===================================== */

      case "number-range": {
        const range = isNumberRange(value)
          ? value
          : {
              min: null,
              max: null,
            };

        function parseNumber(
          input: string
        ): number | null {
          if (input.trim() === "") {
            return null;
          }

          const parsed = Number(input);

          return Number.isFinite(parsed)
            ? parsed
            : null;
        }

        const hasRangeError =
          range.min !== null &&
          range.max !== null &&
          range.min > range.max;

        return (
          <fieldset className="min-w-0 space-y-3">

            <legend className="text-sm font-medium text-text-primary">
              {definition.label}
            </legend>

            <div className="grid grid-cols-2 gap-3">

              <Input
                type="number"

                label="Minimum"

                value={range.min ?? ""}

                min={definition.min}

                max={definition.max}

                step={
                  definition.step ?? "any"
                }

                disabled={filterDisabled}

                onChange={(event) =>
                  handleChange({
                    min: parseNumber(
                      event.target.value
                    ),

                    max: range.max,
                  })
                }
              />

              <Input
                type="number"

                label="Maximum"

                value={range.max ?? ""}

                min={definition.min}

                max={definition.max}

                step={
                  definition.step ?? "any"
                }

                disabled={filterDisabled}

                onChange={(event) =>
                  handleChange({
                    min: range.min,

                    max: parseNumber(
                      event.target.value
                    ),
                  })
                }
              />

            </div>

            {hasRangeError && (
              <p
                role="alert"
                className="text-xs text-danger"
              >
                Minimum cannot exceed maximum.
              </p>
            )}

          </fieldset>
        );
      }

      /* =====================================
         Boolean Filter
      ===================================== */

      case "boolean":
        return (
          <FilterSelect
            label={definition.label}

            description={
              definition.description
            }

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

            onChange={(nextValue) => {
              handleChange(
                nextValue === "true"
                  ? true
                  : nextValue === "false"
                    ? false
                    : null
              );
            }}

            placeholder={
              definition.placeholder ??
              "All"
            }

            clearable={canClear}

            disabled={filterDisabled}

            size={size}
          />
        );

      /* =====================================
         Custom Filter
      ===================================== */

      case "custom":
        return renderCustomFilter ? (
          renderCustomFilter(
            definition,
            value,
            handleChange
          )
        ) : (
          <p className="text-xs text-text-muted">
            Custom filter is not configured.
          </p>
        );

      default:
        return null;
    }
  }

  /* =========================================
     Render Filter Panel
  ========================================= */

  return (
    <section
      aria-label={title}

      aria-busy={isLoading}

      className={cn(
        "min-w-0 rounded-brand-lg",
        "border border-border bg-white",
        "shadow-brand-sm",

        className
      )}
    >
      {/* Panel Header */}

      {showHeader && (
        <div className="border-b border-border-light p-4">

          <div className="flex flex-wrap items-center justify-between gap-2">

            <div className="flex items-center gap-2">

              <SlidersHorizontal
                size={19}
                className="text-burgundy"
                aria-hidden="true"
              />

              <h2 className="text-base font-semibold text-burgundy">
                {title}
              </h2>

              {showActiveCount &&
                activeFilterCount > 0 && (
                  <span className="rounded-full bg-blush px-2 py-0.5 text-xs font-semibold text-burgundy">
                    {activeFilterCount}
                  </span>
                )}

              {isLoading && (
                <LoaderCircle
                  size={16}
                  className="animate-spin text-burgundy motion-reduce:animate-none"
                  aria-hidden="true"
                />
              )}

            </div>

            {onClearAll &&
              activeFilterCount > 0 && (
                <Button
                  variant="ghost"

                  size="sm"

                  disabled={isDisabled}

                  onClick={onClearAll}

                  className="h-auto px-2 py-1 text-xs"
                >
                  Clear All
                </Button>
              )}

          </div>

          {description && (
            <p className="mt-2 text-xs text-text-muted">
              {description}
            </p>
          )}

        </div>
      )}

      {/* Filter Groups */}

      <div className="divide-y divide-border-light">

        {visibleGroups.map((group) => {
          const expanded =
            isGroupExpanded(group);

          const GroupIcon = group.icon;

          return (
            <div
              key={group.id}
              className="p-4"
            >
              {/* Group Header */}

              {group.collapsible ? (
                <button
                  type="button"

                  aria-expanded={expanded}

                  onClick={() =>
                    toggleGroup(group)
                  }

                  className="flex w-full items-center justify-between gap-2 text-left"
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-text-primary">

                    {GroupIcon && (
                      <GroupIcon
                        size={16}
                        className="text-burgundy"
                        aria-hidden="true"
                      />
                    )}

                    {group.title}

                  </span>

                  <ChevronDown
                    size={17}

                    className={cn(
                      "shrink-0 text-text-muted",
                      "transition-transform",
                      expanded && "rotate-180"
                    )}

                    aria-hidden="true"
                  />
                </button>
              ) : (
                <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">

                  {GroupIcon && (
                    <GroupIcon
                      size={16}
                      className="text-burgundy"
                      aria-hidden="true"
                    />
                  )}

                  {group.title}

                </div>
              )}

              {/* Group Content */}

              {expanded && (
                <div className="mt-4 space-y-4">

                  {group.description && (
                    <p className="text-xs text-text-muted">
                      {group.description}
                    </p>
                  )}

                  <div
                    className={
                      layoutClasses[layout]
                    }
                  >
                    {group.filters.map(
                      (definition) => (
                        <div
                          key={definition.id}

                          className={cn(
                            "min-w-0",

                            layout ===
                              "horizontal" &&
                              "min-w-[160px] flex-1"
                          )}
                        >
                          {renderFilter(
                            definition
                          )}
                        </div>
                      )
                    )}
                  </div>

                </div>
              )}

            </div>
          );
        })}

        {visibleGroups.length === 0 && (
          <div className="p-6 text-center">

            <SlidersHorizontal
              size={26}
              className="mx-auto mb-2 text-text-muted"
              aria-hidden="true"
            />

            <p className="text-sm text-text-muted">
              No filters available.
            </p>

          </div>
        )}

      </div>

      {/* Panel Footer */}

      {showFooter &&
        ((showResetButton && onReset) ||
          (showApplyButton && onApply)) && (
          <div className="flex flex-wrap gap-3 border-t border-border-light p-4">

            {showResetButton && onReset && (
              <Button
                variant="outline"

                disabled={isDisabled}

                onClick={onReset}

                className="flex-1"
              >
                <RotateCcw
                  size={15}
                  aria-hidden="true"
                />

                {resetLabel}
              </Button>
            )}

            {showApplyButton && onApply && (
              <Button
                variant="primary"

                disabled={isDisabled}

                isLoading={isLoading}

                onClick={onApply}

                className="flex-1"
              >
                {applyLabel}
              </Button>
            )}

          </div>
        )}

    </section>
  );
}