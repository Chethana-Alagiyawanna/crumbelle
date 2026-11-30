"use client";

import {
  useSyncExternalStore,
} from "react";

import { Tabs } from "./tabs";

import { cn } from "@/lib/utils";

import type {
  VerticalTabsProps,
} from "./types";

/* =========================================
   Responsive Breakpoint
========================================= */

const MOBILE_QUERY = "(max-width: 767px)";

/* =========================================
   Responsive Subscription
========================================= */

function subscribeToViewport(
  callback: () => void
) {
  const mediaQuery =
    window.matchMedia(MOBILE_QUERY);

  mediaQuery.addEventListener(
    "change",
    callback
  );

  return () => {
    mediaQuery.removeEventListener(
      "change",
      callback
    );
  };
}

/* =========================================
   Viewport Snapshots
========================================= */

function getViewportSnapshot() {
  return window.matchMedia(
    MOBILE_QUERY
  ).matches;
}

function getServerSnapshot() {
  return false;
}

/* =========================================
   Reusable Vertical Tabs
========================================= */

export function VerticalTabs({
  sidebarWidth = 240,

  responsive = true,

  variant = "minimal",

  size = "md",

  align = "start",

  fullWidth = true,

  scrollable = true,

  showIcons = true,

  showBadges = true,

  showDescriptions = false,

  className,

  listClassName,

  triggerClassName,

  panelClassName,

  ...props
}: VerticalTabsProps) {
  /* =========================================
     Responsive Viewport
  ========================================= */

  const isMobile = useSyncExternalStore(
    subscribeToViewport,
    getViewportSnapshot,
    getServerSnapshot
  );

  const useHorizontalLayout =
    responsive && isMobile;

  /* =========================================
     Normalize Sidebar Width
  ========================================= */

  const normalizedWidth =
    typeof sidebarWidth === "number"
      ? `${Math.max(120, sidebarWidth)}px`
      : sidebarWidth;

  /* =========================================
     Render Vertical Tabs
  ========================================= */

  return (
    <div
      className="min-w-0 w-full"

      style={
        {
          "--vertical-tabs-width":
            normalizedWidth,
        } as React.CSSProperties
      }
    >
      <Tabs
        {...props}

        orientation={
          useHorizontalLayout
            ? "horizontal"
            : "vertical"
        }

        variant={variant}

        size={size}

        align={align}

        fullWidth={fullWidth}

        scrollable={scrollable}

        showIcons={showIcons}

        showBadges={showBadges}

        showDescriptions={
          showDescriptions
        }

        className={cn(
          "w-full",

          useHorizontalLayout
            ? "gap-4"
            : "gap-6",

          className
        )}

        listClassName={cn(
          useHorizontalLayout
            ? "w-full"
            : [
                "w-[var(--vertical-tabs-width)]",
                "max-w-[45%]",
                "shrink-0",
              ],

          listClassName
        )}

        triggerClassName={cn(
          !useHorizontalLayout &&
            [
              "w-full",
              "justify-start",
              "whitespace-normal",
              "text-left",
              "break-words",
            ],

          triggerClassName
        )}

        panelClassName={cn(
          "min-w-0 w-full",

          panelClassName
        )}
      />
    </div>
  );
}