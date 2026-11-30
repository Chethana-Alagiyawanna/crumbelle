"use client";

import {
  useState,
  useId,
  useRef,
  useEffect,
} from "react";

import {
  ChevronDown,
  Search,
  X,
  LoaderCircle,
  Check,
} from "lucide-react";

import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

import type {
  FilterSelectProps,
  FilterSize,
} from "./types";

import {
  matchesAnySearch,
  toggleFilterOption,
} from "./filter-utils";

/* =========================================
   Component Sizes
========================================= */

const sizeClasses: Record<FilterSize, string> = {
  sm: "min-h-9 text-xs",
  md: "min-h-11 text-sm",
  lg: "min-h-12 text-base",
};

const iconSizes: Record<FilterSize, number> = {
  sm: 14,
  md: 16,
  lg: 18,
};

/* =========================================
   Reusable Filter Select
========================================= */

export function FilterSelect({
  value,
  options,
  onChange,

  label = "Filter",
  placeholder = "All options",
  description,

  multiple = false,
  clearable = true,
  searchable = false,
  showCount = true,
  showLabel = true,

  disabled = false,
  isLoading = false,
  fullWidth = true,

  size = "md",

  className,
}: FilterSelectProps) {
  /* =========================================
     Component State
  ========================================= */

  const [isOpen, setIsOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [shouldRestoreFocus, setShouldRestoreFocus] =
    useState(false);

  const componentId = useId();

  const panelId = `${componentId}-panel`;

  const descriptionId =
    `${componentId}-description`;

  const containerRef =
    useRef<HTMLDivElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const searchRef =
    useRef<HTMLInputElement>(null);

  const isDisabled =
    disabled || isLoading;

  /* =========================================
     Normalize Options
  ========================================= */

  const uniqueOptions = Array.from(
    new Map(
      options.map((option) => [
        option.value,
        option,
      ])
    ).values()
  ).filter(
    (option) => option.value !== ""
  );

  /* =========================================
     Normalize Selected Values
  ========================================= */

  const selectedValues: string[] =
    Array.isArray(value)
      ? [...new Set<string>(value)]
      : value
        ? [value]
        : [];

  const selectedValue =
    selectedValues[0] ?? "";

  const selectedOptions =
    uniqueOptions.filter((option) =>
      selectedValues.includes(option.value)
    );

  const selectedCount =
    selectedValues.length;

  const hasSelection =
    selectedCount > 0;

  /* =========================================
     Filter Searchable Options
  ========================================= */

  const filteredOptions =
    uniqueOptions.filter((option) =>
      matchesAnySearch(
        [
          option.label,
          option.value,
          option.description,
        ],
        searchQuery
      )
    );

  /* =========================================
     Open Dropdown
  ========================================= */

  function openDropdown() {
    if (isDisabled) {
      return;
    }

    setShouldRestoreFocus(false);

    setSearchQuery("");

    setIsOpen(true);
  }

  /* =========================================
     Close Dropdown

     Ref access is handled separately
     inside useEffect.
  ========================================= */

  function closeDropdown(
    restoreFocus = false
  ) {
    setShouldRestoreFocus(restoreFocus);

    setIsOpen(false);

    setSearchQuery("");
  }

  /* =========================================
     Restore Trigger Focus
  ========================================= */

  useEffect(() => {
    if (
      !isOpen &&
      shouldRestoreFocus &&
      !isDisabled
    ) {
      triggerRef.current?.focus();
    }
  }, [
    isOpen,
    shouldRestoreFocus,
    isDisabled,
  ]);

  /* =========================================
     Outside Click and Keyboard Support
  ========================================= */

  useEffect(() => {
    if (!isOpen || isDisabled) {
      return;
    }

    function handleOutsideClick(
      event: PointerEvent
    ) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(
          event.target
        )
      ) {
        setShouldRestoreFocus(false);

        setIsOpen(false);

        setSearchQuery("");
      }
    }

    function handleEscape(
      event: KeyboardEvent
    ) {
      if (event.key !== "Escape") {
        return;
      }

      event.preventDefault();

      event.stopPropagation();

      setShouldRestoreFocus(true);

      setIsOpen(false);

      setSearchQuery("");
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape,
      true
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape,
        true
      );
    };
  }, [
    isOpen,
    isDisabled,
  ]);

  /* =========================================
     Focus Search Input
  ========================================= */

  useEffect(() => {
    if (
      isOpen &&
      searchable &&
      !isDisabled
    ) {
      searchRef.current?.focus();
    }
  }, [
    isOpen,
    searchable,
    isDisabled,
  ]);

  /* =========================================
     Handle Multiple Selection
  ========================================= */

  function handleMultipleSelect(
    optionValue: string
  ) {
    if (isDisabled) {
      return;
    }

    const option = uniqueOptions.find(
      (item) =>
        item.value === optionValue
    );

    if (!option || option.disabled) {
      return;
    }

    const nextValues =
      toggleFilterOption(
        selectedValues,
        optionValue
      );

    if (
      !clearable &&
      nextValues.length === 0
    ) {
      return;
    }

    onChange(nextValues);
  }

  /* =========================================
     Handle Single Selection
  ========================================= */

  function handleSingleSelect(
    optionValue: string
  ) {
    if (isDisabled) {
      return;
    }

    const option = uniqueOptions.find(
      (item) =>
        item.value === optionValue
    );

    if (!option || option.disabled) {
      return;
    }

    onChange(optionValue);

    closeDropdown(true);
  }

  /* =========================================
     Handle Clear Selection
  ========================================= */

  function handleClear() {
    if (
      isDisabled ||
      !clearable
    ) {
      return;
    }

    onChange(
      multiple ? [] : ""
    );
  }

  /* =========================================
     Handle Native Select

     Native selection does not require
     custom dropdown focus restoration.
  ========================================= */

  function handleNativeChange(
    nextValue: string
  ) {
    if (isDisabled) {
      return;
    }

    if (nextValue === "") {
      handleClear();

      return;
    }

    const option = uniqueOptions.find(
      (item) =>
        item.value === nextValue
    );

    if (!option || option.disabled) {
      return;
    }

    onChange(nextValue);
  }

  /* =========================================
     Format Option Labels
  ========================================= */

  function formatOptionLabel(
    option: (typeof uniqueOptions)[number]
  ): string {
    if (
      showCount &&
      typeof option.count === "number"
    ) {
      return (
        `${option.label} ` +
        `(${option.count.toLocaleString("en-LK")})`
      );
    }

    return option.label;
  }

  /* =========================================
     Dropdown Display Text
  ========================================= */

  const displayText = !hasSelection
    ? placeholder
    : multiple && selectedCount > 1
      ? `${selectedCount} selected`
      : selectedOptions[0]?.label ??
        selectedValue;

  /* =========================================
     Native Single Select
  ========================================= */

  if (!multiple && !searchable) {
    const nativeOptions = [
      {
        label: placeholder,
        value: "",
        disabled: !clearable,
      },

      ...uniqueOptions.map((option) => ({
        label: formatOptionLabel(option),
        value: option.value,
        disabled: option.disabled ?? false,
      })),
    ];

    return (
      <div
        className={cn(
          "min-w-0",
          fullWidth ? "w-full" : "w-auto",
          className
        )}
        aria-busy={isLoading}
      >
        <Select
          id={componentId}

          label={
            showLabel ? label : undefined
          }

          value={
            uniqueOptions.some(
              (option) =>
                option.value === selectedValue
            )
              ? selectedValue
              : ""
          }

          options={nativeOptions}

          disabled={isDisabled}

          fullWidth={fullWidth}

          helperText={description}

          aria-label={label}

          onChange={(event) =>
            handleNativeChange(
              event.target.value
            )
          }

          className={cn(
            sizeClasses[size],
            !fullWidth &&
              "sm:min-w-[160px]"
          )}
        />

        {isLoading && (
          <span
            role="status"
            className="sr-only"
          >
            Loading filter options...
          </span>
        )}
      </div>
    );
  }

  /* =========================================
     Custom Searchable Dropdown
  ========================================= */

  return (
    <div
      ref={containerRef}

      className={cn(
        "relative min-w-0",
        fullWidth ? "w-full" : "w-auto",
        className
      )}

      aria-busy={isLoading}

      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          closeDropdown();
        }
      }}
    >
      {/* Filter Label */}

      {showLabel && (
        <label
          htmlFor={componentId}
          className="mb-1.5 block text-sm font-medium text-text-primary"
        >
          {label}
        </label>
      )}

      {/* Dropdown Trigger */}

      <div className="relative">
        <button
          ref={triggerRef}

          id={componentId}

          type="button"

          disabled={isDisabled}

          aria-label={`${label}: ${displayText}`}

          aria-expanded={
            isOpen && !isDisabled
          }

          aria-controls={
            isOpen && !isDisabled
              ? panelId
              : undefined
          }

          aria-describedby={
            description
              ? descriptionId
              : undefined
          }

          onClick={() => {
            if (isDisabled) {
              return;
            }

            if (isOpen) {
              closeDropdown();
            } else {
              openDropdown();
            }
          }}

          className={cn(
            "flex w-full items-center justify-between",
            "gap-2 rounded-brand-md border",
            "border-border bg-white px-3 py-2",
            "text-left transition-colors",

            sizeClasses[size],

            isOpen &&
              !isDisabled &&
              "border-burgundy ring-1 ring-burgundy",

            hasSelection
              ? "text-text-primary"
              : "text-text-muted",

            clearable &&
              hasSelection &&
              "pr-16",

            "hover:border-burgundy/50",

            "disabled:cursor-not-allowed",
            "disabled:bg-surface-muted",
            "disabled:opacity-60",

            !fullWidth &&
              "sm:min-w-[160px]"
          )}
        >
          <span className="min-w-0 flex-1 truncate">
            {displayText}
          </span>

          {isLoading ? (
            <LoaderCircle
              size={iconSizes[size]}
              className="shrink-0 animate-spin text-burgundy motion-reduce:animate-none"
              aria-hidden="true"
            />
          ) : (
            <ChevronDown
              size={iconSizes[size]}

              className={cn(
                "shrink-0 text-text-muted",
                "transition-transform",
                isOpen &&
                  !isDisabled &&
                  "rotate-180"
              )}

              aria-hidden="true"
            />
          )}
        </button>

        {/* Clear Selection Button */}

        {clearable && hasSelection && (
          <button
            type="button"

            disabled={isDisabled}

            aria-label={`Clear ${label}`}

            title={`Clear ${label}`}

            onClick={() => {
              handleClear();

              triggerRef.current?.focus();
            }}

            className={cn(
              "absolute right-9 top-1/2",
              "-translate-y-1/2",
              "rounded-brand-sm p-1",
              "text-text-muted",
              "hover:bg-blush hover:text-burgundy",
              "disabled:opacity-50"
            )}
          >
            <X
              size={iconSizes[size]}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Filter Description */}

      {description && (
        <p
          id={descriptionId}
          className="mt-1.5 text-xs text-text-muted"
        >
          {description}
        </p>
      )}

      {/* Dropdown Panel */}

      {isOpen && !isDisabled && (
        <div
          id={panelId}

          role="group"

          aria-label={`${label} options`}

          className={cn(
            "absolute left-0 right-0 top-full z-50",
            "mt-2 overflow-hidden",
            "rounded-brand-lg border border-border",
            "bg-white shadow-brand-lg",
            "min-w-0"
          )}
        >
          {/* Search Options */}

          {searchable && (
            <div className="border-b border-border-light p-3">
              <Input
                ref={searchRef}

                type="text"

                value={searchQuery}

                placeholder="Search options..."

                aria-label={`Search ${label} options`}

                autoComplete="off"

                leftIcon={
                  <Search
                    size={15}
                    aria-hidden="true"
                  />
                }

                onChange={(event) =>
                  setSearchQuery(
                    event.target.value
                  )
                }

                className="h-9 text-sm"
              />
            </div>
          )}

          {/* Options List */}

          <div className="max-h-64 overflow-y-auto p-2">
            {filteredOptions.length === 0 ? (
              <div className="px-3 py-6 text-center">
                <Search
                  size={24}
                  className="mx-auto mb-2 text-text-muted"
                  aria-hidden="true"
                />

                <p className="text-sm font-medium text-text-primary">
                  No options found
                </p>

                <p className="mt-1 text-xs text-text-muted">
                  Try a different search term.
                </p>
              </div>
            ) : (
              filteredOptions.map((option) => {
                const isSelected =
                  selectedValues.includes(
                    option.value
                  );

                return multiple ? (
                  /* Multiple Selection */

                  <div
                    key={option.value}

                    className={cn(
                      "rounded-brand-sm px-2 py-2",
                      "transition-colors",

                      isSelected &&
                        "bg-blush/50",

                      !option.disabled &&
                        "hover:bg-surface-muted",

                      option.disabled &&
                        "opacity-50"
                    )}
                  >
                    <Checkbox
                      checked={isSelected}

                      disabled={
                        isDisabled ||
                        option.disabled
                      }

                      onChange={() =>
                        handleMultipleSelect(
                          option.value
                        )
                      }

                      label={
                        <span className="flex flex-wrap items-center gap-2">
                          {option.icon && (
                            <option.icon
                              size={15}
                              className="text-text-muted"
                              aria-hidden="true"
                            />
                          )}

                          <span>
                            {option.label}
                          </span>

                          {showCount &&
                            typeof option.count ===
                              "number" && (
                              <span className="rounded-full bg-surface-muted px-2 py-0.5 text-xs text-text-muted">
                                {option.count.toLocaleString(
                                  "en-LK"
                                )}
                              </span>
                            )}
                        </span>
                      }

                      description={
                        option.description
                      }
                    />
                  </div>
                ) : (
                  /* Single Selection */

                  <button
                    key={option.value}

                    type="button"

                    disabled={
                      isDisabled ||
                      option.disabled
                    }

                    aria-pressed={isSelected}

                    onClick={() =>
                      handleSingleSelect(
                        option.value
                      )
                    }

                    className={cn(
                      "flex w-full items-center",
                      "gap-2 rounded-brand-sm",
                      "px-3 py-2.5 text-left",
                      "text-sm transition-colors",

                      isSelected
                        ? "bg-blush text-burgundy"
                        : "text-text-primary hover:bg-surface-muted",

                      "disabled:cursor-not-allowed",
                      "disabled:opacity-50"
                    )}
                  >
                    {option.icon && (
                      <option.icon
                        size={16}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                    )}

                    <span className="min-w-0 flex-1">
                      <span className="block">
                        {option.label}
                      </span>

                      {option.description && (
                        <span className="mt-0.5 block text-xs text-text-muted">
                          {option.description}
                        </span>
                      )}
                    </span>

                    {showCount &&
                      typeof option.count ===
                        "number" && (
                        <span className="rounded-full bg-surface-muted px-2 py-0.5 text-xs text-text-muted">
                          {option.count.toLocaleString(
                            "en-LK"
                          )}
                        </span>
                      )}

                    {isSelected && (
                      <Check
                        size={16}
                        className="shrink-0 text-burgundy"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Dropdown Footer */}

          {(multiple || clearable) && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-light p-3">
              <span className="text-xs text-text-muted">
                {selectedCount} selected
              </span>

              <div className="flex items-center gap-2">
                {clearable && (
                  <Button
                    type="button"

                    variant="ghost"

                    size="sm"

                    disabled={
                      isDisabled ||
                      !hasSelection
                    }

                    onClick={handleClear}
                  >
                    Clear
                  </Button>
                )}

                <Button
                  type="button"

                  variant="primary"

                  size="sm"

                  disabled={isDisabled}

                  onClick={() =>
                    closeDropdown(true)
                  }
                >
                  Done
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Screen Reader Status */}

      <span
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {isLoading
          ? "Loading filter options..."
          : `${selectedCount} options selected`}
      </span>
    </div>
  );
}