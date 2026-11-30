"use client";

import { useEffect, useRef } from "react";

import { Check, Minus } from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  DataTableSelectionProps,
} from "./types";

/* =========================================
   Data Table Selection Component
========================================= */

export function DataTableSelection({
  checked,
  indeterminate = false,
  disabled = false,
  label,
  onChange,
  className,
}: DataTableSelectionProps) {
  const checkboxRef =
    useRef<HTMLInputElement>(null);

  /* =========================================
     Indeterminate Checkbox State
  ========================================= */

  useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate =
        indeterminate;
    }
  }, [indeterminate]);

  const isSelected =
    checked || indeterminate;

  /* =========================================
     Component Render
  ========================================= */

  return (
    <label
      className={cn(
        "relative inline-flex h-5 w-5",
        "shrink-0 items-center justify-center",

        disabled
          ? "cursor-not-allowed opacity-50"
          : "cursor-pointer",

        className
      )}
      onClick={(event) =>
        event.stopPropagation()
      }
    >
      {/* Native Checkbox */}

      <input
        ref={checkboxRef}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={label}
        aria-checked={
          indeterminate
            ? "mixed"
            : checked
        }
        onChange={(event) => {
          onChange(
            indeterminate
              ? true
              : event.target.checked
          );
        }}
        onKeyDown={(event) =>
          event.stopPropagation()
        }
        className={cn(
          "peer h-5 w-5",
          "appearance-none",
          "rounded-[5px]",
          "border border-border",
          "bg-white",
          "transition-colors duration-150",

          "focus-visible:outline-2",
          "focus-visible:outline-offset-2",
          "focus-visible:outline-burgundy",

          isSelected &&
            "border-burgundy bg-burgundy",

          !disabled &&
            "cursor-pointer hover:border-burgundy",

          disabled &&
            "cursor-not-allowed"
        )}
      />

      {/* Selection Indicator */}

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none",
          "absolute inset-0",
          "flex items-center justify-center",
          "text-white",
          "transition-opacity duration-150",

          isSelected
            ? "opacity-100"
            : "opacity-0"
        )}
      >
        {indeterminate ? (
          <Minus
            size={14}
            strokeWidth={3}
          />
        ) : (
          <Check
            size={14}
            strokeWidth={3}
          />
        )}
      </span>
    </label>
  );
}