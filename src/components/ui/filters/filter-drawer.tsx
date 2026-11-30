"use client";

import {
  useEffect,
  useId,
  useRef,
} from "react";

import {
  SlidersHorizontal,
  X,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { FilterPanel } from "./filter-panel";

import { cn } from "@/lib/utils";

import type {
  FilterDrawerProps,
} from "./types";

/* =========================================
   Reusable Mobile Filter Drawer
========================================= */

export function FilterDrawer({
  isOpen,
  onClose,

  position = "right",

  closeOnApply = true,
  closeOnBackdrop = true,
  closeOnEscape = true,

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

  onApply,
  onReset,
  onClearAll,

  className,

  ...panelProps
}: FilterDrawerProps) {
  /* =========================================
     Component References
  ========================================= */

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const titleId = useId();

  const descriptionId = useId();

  const isDisabled =
    disabled || isLoading;

  /* =========================================
     Native Dialog Visibility
  ========================================= */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  /* =========================================
     Prevent Background Scrolling
  ========================================= */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  /* =========================================
     Handle Close
  ========================================= */

  function handleClose() {
    if (isLoading) {
      return;
    }

    onClose();
  }

  /* =========================================
     Handle Apply Filters
  ========================================= */

  function handleApply() {
    if (isDisabled) {
      return;
    }

    onApply?.();

    if (closeOnApply) {
      onClose();
    }
  }

  /* =========================================
     Render Filter Drawer
  ========================================= */

  return (
    <dialog
      ref={dialogRef}

      aria-labelledby={titleId}

      aria-describedby={
        description
          ? descriptionId
          : undefined
      }

      aria-busy={isLoading}

      onCancel={(event) => {
        event.preventDefault();

        if (closeOnEscape) {
          handleClose();
        }
      }}

      onClick={(event) => {
        if (
          closeOnBackdrop &&
          event.target ===
            event.currentTarget
        ) {
          const rect =
            event.currentTarget
              .getBoundingClientRect();

          const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

          if (outside) {
            handleClose();
          }
        }
      }}

      className={cn(
        "fixed inset-y-0 m-0",
        "h-dvh max-h-dvh",
        "w-full max-w-[420px]",
        "overflow-hidden border-0",
        "bg-white p-0 shadow-brand-lg",

        "backdrop:bg-black/50",

        position === "left"
          ? "left-0 right-auto filter-drawer-left"
          : "left-auto right-0 filter-drawer-right",

        className
      )}
    >
      <div className="flex h-full min-h-0 flex-col">

        {/* Drawer Header */}

        <header className="shrink-0 border-b border-border-light bg-white p-4">

          <div className="flex items-center justify-between gap-3">

            <div
              className={cn(
                "flex min-w-0 items-center gap-2",

                !showHeader && "sr-only"
              )}
            >
              <SlidersHorizontal
                size={21}
                className="shrink-0 text-burgundy"
                aria-hidden="true"
              />

              <h2
                id={titleId}
                className="text-xl font-semibold text-burgundy"
              >
                {title}
              </h2>

              {showActiveCount &&
                activeFilterCount > 0 && (
                  <span className="rounded-full bg-blush px-2 py-0.5 text-xs font-semibold text-burgundy">
                    {activeFilterCount}
                  </span>
                )}

            </div>

            <button
              type="button"

              aria-label="Close filters"

              disabled={isLoading}

              onClick={handleClose}

              className={cn(
                "ml-auto rounded-brand-md p-2",
                "text-text-muted transition-colors",
                "hover:bg-blush hover:text-burgundy",
                "disabled:opacity-50"
              )}
            >
              <X
                size={22}
                aria-hidden="true"
              />
            </button>

          </div>

          {description && (
            <p
              id={descriptionId}
              className="mt-2 text-sm text-text-muted"
            >
              {description}
            </p>
          )}

          {onClearAll &&
            activeFilterCount > 0 && (
              <Button
                variant="ghost"

                size="sm"

                disabled={isDisabled}

                onClick={onClearAll}

                className="mt-2 h-auto px-0 py-1 text-xs"
              >
                Clear All Filters
              </Button>
            )}

        </header>

        {/* Scrollable Filter Content */}

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">

          <FilterPanel
            {...panelProps}

            title={title}

            activeFilterCount={
              activeFilterCount
            }

            disabled={disabled}

            isLoading={isLoading}

            showHeader={false}

            showFooter={false}

            showActiveCount={false}

            className="rounded-none border-0 shadow-none"
          />

        </div>

        {/* Sticky Drawer Footer */}

        {showFooter && (
          <footer className="shrink-0 border-t border-border-light bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">

            <div className="flex gap-3">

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

              {showApplyButton && (
                <Button
                  variant="primary"

                  disabled={isDisabled}

                  isLoading={isLoading}

                  onClick={handleApply}

                  className="flex-1"
                >
                  {applyLabel}

                  {activeFilterCount > 0 &&
                    ` (${activeFilterCount})`}
                </Button>
              )}

            </div>

          </footer>
        )}

      </div>

    </dialog>
  );
}