"use client";

import { Tabs } from "./tabs";

import type {
  HorizontalTabsProps,
} from "./types";

/* =========================================
   Reusable Horizontal Tabs
========================================= */

export function HorizontalTabs({
  variant = "underline",

  size = "md",

  align = "start",

  scrollable = true,

  fullWidth = false,

  ...props
}: HorizontalTabsProps) {
  return (
    <Tabs
      {...props}

      orientation="horizontal"

      variant={variant}

      size={size}

      align={align}

      scrollable={scrollable}

      fullWidth={fullWidth}
    />
  );
}