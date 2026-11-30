"use client";

import {
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  Search,
  X,
  LoaderCircle,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useDebounce } from "@/hooks/use-debounce";

import { cn } from "@/lib/utils";

import type {
  SearchInputProps,
  FilterSize,
} from "./types";

import {
  DEFAULT_DEBOUNCE_DELAY,
  DEFAULT_SEARCH_MIN_LENGTH,
} from "./filter-utils";

/* =========================================
   Search Input Sizes
========================================= */

const sizeClasses: Record<FilterSize, string> = {
  sm: "h-9 text-xs",
  md: "h-11 text-sm",
  lg: "h-12 text-base",
};

const iconSizes: Record<FilterSize, number> = {
  sm: 15,
  md: 18,
  lg: 20,
};

/* =========================================
   Reusable Search Input
========================================= */

export function SearchInput({
  value,
  onChange,
  onSearch,
  onClear,

  placeholder = "Search...",
  label,

  debounceDelay = DEFAULT_DEBOUNCE_DELAY,

  minLength = DEFAULT_SEARCH_MIN_LENGTH,
  maxLength,

  showSearchIcon = true,
  showClearButton = true,
  showSearchButton = false,

  searchButtonText = "Search",

  disabled = false,
  isLoading = false,
  autoFocus = false,
  fullWidth = true,

  size = "md",

  className,
}: SearchInputProps) {
  /* =========================================
     References
  ========================================= */

  const inputRef =
    useRef<HTMLInputElement>(null);

  const lastSearchRef =
    useRef<string>(value.trim());

  /* =========================================
     Debounced Search Value
  ========================================= */

  const debouncedValue = useDebounce(
    value,
    debounceDelay
  );

  const normalizedMinLength =
    Number.isFinite(minLength)
      ? Math.max(0, Math.floor(minLength))
      : DEFAULT_SEARCH_MIN_LENGTH;

  const canSearch =
    value.trim().length === 0 ||
    value.trim().length >= normalizedMinLength;

  /* =========================================
     Execute Search
  ========================================= */

  const executeSearch = useCallback(
    (query: string) => {
      if (disabled || !onSearch) {
        return;
      }

      const trimmedQuery = query.trim();

      if (
        trimmedQuery.length > 0 &&
        trimmedQuery.length < normalizedMinLength
      ) {
        return;
      }

      if (
        lastSearchRef.current === trimmedQuery
      ) {
        return;
      }

      lastSearchRef.current = trimmedQuery;

      onSearch(trimmedQuery);
    },
    [
      disabled,
      normalizedMinLength,
      onSearch,
    ]
  );

  /* =========================================
     Automatic Debounced Search
  ========================================= */

  useEffect(() => {
    if (debouncedValue !== value) {
      return;
    }

    executeSearch(debouncedValue);
  }, [
    debouncedValue,
    value,
    executeSearch,
  ]);

  /* =========================================
     Handle Clear
  ========================================= */

  function handleClear() {
    if (disabled) {
      return;
    }

    onChange("");

    executeSearch("");

    onClear?.();

    inputRef.current?.focus();
  }

  /* =========================================
     Handle Manual Search
  ========================================= */

  function handleSearch() {
    if (disabled || !canSearch) {
      return;
    }

    executeSearch(value);
  }

  /* =========================================
     Keyboard Support
  ========================================= */

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (
      event.nativeEvent.isComposing ||
      disabled
    ) {
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();

      handleSearch();
    }

    if (
      event.key === "Escape" &&
      value.length > 0
    ) {
      event.preventDefault();
      event.stopPropagation();

      handleClear();
    }
  }

  /* =========================================
     Search Input Icons
  ========================================= */

  const leftIcon = showSearchIcon ? (
    <Search
      size={iconSizes[size]}
      className="text-text-muted"
      aria-hidden="true"
    />
  ) : undefined;

  const rightIcon = (
    <div className="flex items-center gap-2">
      {isLoading && (
        <LoaderCircle
          size={iconSizes[size]}
          className="animate-spin text-burgundy motion-reduce:animate-none"
          aria-hidden="true"
        />
      )}

      {showClearButton &&
        value.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            disabled={disabled}
            aria-label="Clear search"
            title="Clear search"
            className={cn(
              "pointer-events-auto",
              "inline-flex shrink-0 items-center justify-center",
              "rounded-brand-sm p-1",
              "text-text-muted",
              "transition-colors",
              "hover:bg-blush hover:text-burgundy",
              "disabled:cursor-not-allowed",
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
  );

  /* =========================================
     Render Component
  ========================================= */

  return (
    <div
      className={cn(
        fullWidth ? "w-full" : "w-auto",
        "min-w-0",
        className
      )}
      role="search"
      aria-label={label || "Search records"}
      aria-busy={isLoading}
    >
      <div
        className={cn(
          "flex items-end gap-2",
          fullWidth && "w-full"
        )}
      >
        <div className="min-w-0 flex-1">
          <Input
            ref={inputRef}

            type="text"

            inputMode="search"

            label={label}

            value={value}

            placeholder={placeholder}

            disabled={disabled}

            autoFocus={autoFocus}

            autoComplete="off"

            maxLength={maxLength}

            aria-label={label || placeholder}

            leftIcon={leftIcon}

            rightIcon={
              isLoading ||
              (
                showClearButton &&
                value.length > 0
              )
                ? rightIcon
                : undefined
            }

            onChange={(event) =>
              onChange(event.target.value)
            }

            onKeyDown={handleKeyDown}

            className={cn(
              sizeClasses[size],

              showSearchIcon && "pl-10",

              isLoading &&
                showClearButton &&
                value.length > 0
                ? "pr-20"
                : (
                    isLoading ||
                    (
                      showClearButton &&
                      value.length > 0
                    )
                  ) && "pr-12"
            )}
          />
        </div>

        {showSearchButton && (
          <Button
            type="button"

            variant="primary"

            size={size}

            disabled={
              disabled ||
              isLoading ||
              !canSearch
            }

            onClick={handleSearch}

            className={cn(
              "shrink-0",
              sizeClasses[size]
            )}
          >
            <Search
              size={iconSizes[size]}
              aria-hidden="true"
            />

            <span>
              {searchButtonText}
            </span>
          </Button>
        )}
      </div>

      {value.trim().length > 0 &&
        value.trim().length <
          normalizedMinLength && (
          <p className="mt-1.5 text-xs text-text-muted">
            Enter at least{" "}
            {normalizedMinLength}{" "}
            {normalizedMinLength === 1
              ? "character"
              : "characters"}{" "}
            to search.
          </p>
        )}

      <span
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {isLoading ? "Searching..." : ""}
      </span>
    </div>
  );
}