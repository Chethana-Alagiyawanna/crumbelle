"use client";

import {
  useEffect,
  useRef,
} from "react";

import {
  Trash2,
  LoaderCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  getSelectedCartItems,
} from "./cart-utils";

import type {
  CartSelectionProps,
} from "./types";

export function CartSelection({
  items,

  selectedIds,

  disabled = false,

  isRemoving = false,

  showRemoveSelected = true,

  onSelectionChange,

  onRemoveSelected,

  className,
}: CartSelectionProps) {
  const checkboxRef =
    useRef<HTMLInputElement>(null);

  const selectedItems =
    getSelectedCartItems(
      items,
      selectedIds
    );

  const selectedCount =
    selectedItems.length;

  const allSelected =
    items.length > 0 &&
    selectedCount === items.length;

  const partiallySelected =
    selectedCount > 0 &&
    !allSelected;

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate =
        partiallySelected;
    }
  }, [partiallySelected]);

  const isDisabled =
    disabled || isRemoving;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3",
        "rounded-brand-md border border-border bg-white p-4",

        className
      )}
    >
      <label className="flex cursor-pointer items-center gap-3">
        <input
          ref={checkboxRef}
          type="checkbox"
          checked={allSelected}
          disabled={
            isDisabled ||
            items.length === 0
          }
          onChange={(event) =>
            onSelectionChange(
              event.target.checked
                ? items.map(
                    (item) => item.id
                  )
                : []
            )
          }
          className="h-4 w-4 accent-burgundy"
        />

        <span className="text-sm font-medium text-text-primary">
          Select all
        </span>

        <span className="text-xs text-text-muted">
          ({selectedCount}/{items.length})
        </span>
      </label>

      {showRemoveSelected &&
        onRemoveSelected && (
          <button
            type="button"
            disabled={
              isDisabled ||
              selectedCount === 0
            }
            onClick={() =>
              onRemoveSelected(
                selectedItems.map(
                  (item) => item.id
                )
              )
            }
            className="inline-flex items-center gap-2 text-xs font-medium text-danger hover:underline disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isRemoving ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}

            Remove Selected
          </button>
        )}
    </div>
  );
}