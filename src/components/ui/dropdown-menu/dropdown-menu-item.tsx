"use client";

import Link from "next/link";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  DropdownMenuItemProps,
  DropdownMenuSize,
  DropdownMenuVariant,
} from "./types";

/* =========================================
   Item Size Configuration
========================================= */

const itemSizes: Record<
  DropdownMenuSize,
  string
> = {
  sm: "px-2.5 py-2 text-xs",

  md: "px-3 py-2.5 text-sm",

  lg: "px-4 py-3 text-base",
};

const iconSizes: Record<
  DropdownMenuSize,
  number
> = {
  sm: 14,

  md: 16,

  lg: 18,
};

/* =========================================
   Item Variant Configuration
========================================= */

const itemVariants: Record<
  DropdownMenuVariant,
  string
> = {
  default:
    "text-text-primary hover:bg-surface-muted",

  primary:
    "text-burgundy hover:bg-blush/50",

  danger:
    "text-danger hover:bg-danger-light",

  success:
    "text-success hover:bg-success-light",

  warning:
    "text-warning hover:bg-warning-light",
};

/* =========================================
   Reusable Dropdown Menu Item
========================================= */

export function DropdownMenuItem({
  item,

  size = "md",

  active = false,

  onSelect,

  className,
}: DropdownMenuItemProps) {
  /* =========================================
     Hidden Item
  ========================================= */

  if (item.hidden) {
    return null;
  }

  const itemType =
    item.type ?? "action";

  /* =========================================
     Separator
  ========================================= */

  if (itemType === "separator") {
    return (
      <div
        role="separator"

        className={cn(
          "my-1 border-t border-border-light",

          item.className,

          className
        )}
      />
    );
  }

  /* =========================================
     Section Label
  ========================================= */

  if (itemType === "label") {
    return (
      <div
        role="presentation"

        className={cn(
          "px-3 py-2",

          "text-xs font-semibold",

          "text-text-muted",

          item.className,

          className
        )}
      >
        {item.label}
      </div>
    );
  }

  /* =========================================
     Item Configuration
  ========================================= */

  const Icon = item.icon;

  const isCheckbox =
    itemType === "checkbox";

  const isLink =
    itemType === "link";

  const isDisabled =
    Boolean(item.disabled) ||
    (isLink && !item.href);

  /* =========================================
     Handle Selection
  ========================================= */

  function handleSelect() {
    if (isDisabled) {
      return;
    }

    if (onSelect) {
      onSelect(item);

      return;
    }

    if (isCheckbox) {
      item.onCheckedChange?.(
        !item.checked
      );
    }

    item.onClick?.();
  }

  /* =========================================
     Item Styling
  ========================================= */

  const itemClassName = cn(
    "flex w-full items-center gap-3",

    "rounded-brand-sm text-left",

    "transition-colors",

    "motion-reduce:transition-none",

    "focus-visible:outline-none",

    "focus-visible:ring-2",

    "focus-visible:ring-inset",

    "focus-visible:ring-burgundy",

    "focus:bg-surface-muted",

    itemSizes[size],

    itemVariants[
      item.variant ?? "default"
    ],

    active &&
      "bg-blush/50",

    isDisabled &&
      [
        "cursor-not-allowed",
        "opacity-50",
        "pointer-events-none",
      ],

    item.className,

    className
  );

  /* =========================================
     Shared Item Content
  ========================================= */

  const content = (
    <>
      {/* Checkbox Indicator */}

      {isCheckbox && (
        <span
          aria-hidden="true"

          className={cn(
            "flex size-4 shrink-0",

            "items-center justify-center",

            "rounded border",

            item.checked
              ? "border-burgundy bg-burgundy text-white"
              : "border-border bg-white"
          )}
        >
          {item.checked && (
            <Check
              size={12}

              strokeWidth={3}
            />
          )}
        </span>
      )}

      {/* Item Icon */}

      {Icon && (
        <Icon
          size={iconSizes[size]}

          className="shrink-0"

          aria-hidden="true"
        />
      )}

      {/* Label and Description */}

      <span className="min-w-0 flex-1">
        <span className="block font-medium">
          {item.label}
        </span>

        {item.description && (
          <span
            className={cn(
              "mt-0.5 block",

              "text-xs font-normal",

              "text-text-muted"
            )}
          >
            {item.description}
          </span>
        )}
      </span>

      {/* Item Badge */}

      {item.badge !== undefined && (
        <span
          className={cn(
            "inline-flex shrink-0",

            "items-center justify-center",

            "rounded-full",

            "bg-blush px-2 py-0.5",

            "text-xs font-medium",

            "text-burgundy"
          )}
        >
          {item.badge}
        </span>
      )}

      {/* Shortcut Label */}

      {item.shortcut && (
        <span
          className={cn(
            "ml-auto shrink-0",

            "whitespace-nowrap",

            "text-xs text-text-muted"
          )}
        >
          {item.shortcut}
        </span>
      )}
    </>
  );

  /* =========================================
     Navigation Link
  ========================================= */

  if (
    isLink &&
    item.href &&
    !isDisabled
  ) {
    return (
      <Link
        href={item.href}

        target={item.target}

        rel={
          item.target === "_blank"
            ? "noopener noreferrer"
            : undefined
        }

        role="menuitem"

        tabIndex={-1}

        data-menu-item="true"

        data-menu-label={item.label}

        onClick={handleSelect}

        className={itemClassName}
      >
        {content}
      </Link>
    );
  }

  /* =========================================
     Action / Checkbox Item
  ========================================= */

  return (
    <button
      type="button"

      role={
        isCheckbox
          ? "menuitemcheckbox"
          : "menuitem"
      }

      aria-checked={
        isCheckbox
          ? Boolean(item.checked)
          : undefined
      }

      aria-disabled={
        isDisabled || undefined
      }

      disabled={isDisabled}

      tabIndex={-1}

      data-menu-item="true"

      data-menu-label={item.label}

      onClick={handleSelect}

      className={itemClassName}
    >
      {content}
    </button>
  );
}