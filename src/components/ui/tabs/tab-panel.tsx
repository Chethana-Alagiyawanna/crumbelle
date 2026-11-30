"use client";

import { cn } from "@/lib/utils";

import type {
  TabPanelProps,
} from "./types";

/* =========================================
   Reusable Tab Panel
========================================= */

export function TabPanel({
  id,

  active,

  labelledBy,

  children,

  keepMounted = false,

  disabled = false,

  className,
}: TabPanelProps) {
  return (
    <div
      id={id}

      role="tabpanel"

      aria-labelledby={labelledBy}

      hidden={!active}

      tabIndex={
        active && !disabled ? 0 : -1
      }

      className={cn(
        "min-w-0 w-full",

        "focus-visible:outline-none",

        "focus-visible:ring-2",

        "focus-visible:ring-burgundy",

        "focus-visible:ring-offset-2",

        className,

        !active && "hidden"
      )}
    >
      {(active || keepMounted) &&
        children}
    </div>
  );
}