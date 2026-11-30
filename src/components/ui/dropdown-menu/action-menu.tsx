"use client";

import {
  Ellipsis,
  EllipsisVertical,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { DropdownMenu } from "./dropdown-menu";

import type {
  ActionMenuProps,
} from "./types";

/* =========================================
   Button Size Configuration
========================================= */

const buttonSizes = {
  sm: "size-8 min-h-8 p-0",

  md: "size-10 min-h-10 p-0",

  lg: "size-12 min-h-12 p-0",
};

/* =========================================
   Icon Size Configuration
========================================= */

const iconSizes = {
  sm: 16,

  md: 20,

  lg: 24,
};

/* =========================================
   Button Variant Configuration
========================================= */

const buttonVariants = {
  ghost: cn(
    "border-transparent",

    "bg-transparent",

    "text-text-secondary",

    "hover:border-transparent",

    "hover:bg-surface-muted",

    "hover:text-burgundy"
  ),

  outline: cn(
    "border-border",

    "bg-white",

    "text-text-secondary",

    "hover:border-burgundy",

    "hover:text-burgundy"
  ),

  secondary: cn(
    "border-transparent",

    "bg-blush",

    "text-burgundy",

    "hover:border-transparent",

    "hover:bg-blush/70"
  ),
};

/* =========================================
   Reusable Action Menu
========================================= */

export function ActionMenu({
  orientation = "horizontal",

  buttonVariant = "ghost",

  buttonSize = "md",

  tooltip = "More actions",

  ariaLabel,

  align = "end",

  side = "bottom",

  size = "md",

  minWidth = 180,

  offset = 6,

  className,

  triggerClassName,

  contentClassName,

  ...props
}: ActionMenuProps) {
  /* =========================================
     Select Action Icon
  ========================================= */

  const Icon =
    orientation === "vertical"
      ? EllipsisVertical
      : Ellipsis;

  /* =========================================
     Render Action Menu
  ========================================= */

  return (
    <DropdownMenu
      {...props}

      align={align}

      side={side}

      size={size}

      minWidth={minWidth}

      offset={offset}

      showChevron={false}

      ariaLabel={
        ariaLabel ?? tooltip
      }

      trigger={
        <span
          title={tooltip}

          className="inline-flex items-center justify-center"
        >
          {!props.isLoading && (
            <Icon
              size={
                iconSizes[buttonSize]
              }

              strokeWidth={2}

              aria-hidden="true"
            />
          )}
        </span>
      }

      className={cn(
        "shrink-0",

        className
      )}

      triggerClassName={cn(
        "shrink-0",

        "rounded-brand-md",

        buttonSizes[buttonSize],

        buttonVariants[buttonVariant],

        triggerClassName
      )}

      contentClassName={cn(
        "text-left",

        contentClassName
      )}
    />
  );
}