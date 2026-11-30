"use client";

import {
  useId,
  useState,
} from "react";

import type {
  KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";

import type {
  TabsProps,
  TabSize,
  TabVariant,
  TabAlignment,
} from "./types";

import { TabPanel } from "./tab-panel";

/* =========================================
   Size Configuration
========================================= */

const sizeClasses: Record<TabSize, string> = {
  sm: "min-h-9 px-3 py-2 text-xs",
  md: "min-h-11 px-4 py-2.5 text-sm",
  lg: "min-h-12 px-5 py-3 text-base",
};

const iconSizes: Record<TabSize, number> = {
  sm: 14,
  md: 16,
  lg: 18,
};

/* =========================================
   Tab List Variants
========================================= */

const listVariants: Record<TabVariant, string> = {
  underline: "border-border",

  pills: "gap-2",

  boxed:
    "gap-1 rounded-brand-lg bg-surface-muted p-1",

  minimal: "gap-1",
};

/* =========================================
   Tab Trigger Variants
========================================= */

const triggerVariants: Record<
  TabVariant,
  {
    base: string;
    active: string;
    inactive: string;
  }
> = {
  underline: {
    base: "rounded-none border-transparent",

    active:
      "border-burgundy font-semibold text-burgundy",

    inactive:
      "text-text-secondary hover:text-burgundy",
  },

  pills: {
    base: "rounded-full",

    active:
      "bg-burgundy font-medium text-white",

    inactive:
      "bg-blush/50 text-burgundy hover:bg-blush",
  },

  boxed: {
    base: "rounded-brand-md",

    active:
      "bg-white font-semibold text-burgundy shadow-brand-sm",

    inactive:
      "text-text-secondary hover:text-burgundy",
  },

  minimal: {
    base: "rounded-brand-md",

    active:
      "bg-blush font-semibold text-burgundy",

    inactive:
      "text-text-secondary hover:bg-surface-muted",
  },
};

/* =========================================
   Alignment Configuration
========================================= */

const alignmentClasses: Record<
  TabAlignment,
  string
> = {
  start: "justify-start",

  center: "justify-center",

  end: "justify-end",

  stretch: "justify-between",
};

/* =========================================
   Reusable Tabs Component
========================================= */

export function Tabs({
  items,

  value,
  defaultValue,
  onChange,

  orientation = "horizontal",
  variant = "underline",
  size = "md",
  align = "start",

  activationMode = "automatic",

  fullWidth = false,
  scrollable = true,

  showIcons = true,
  showBadges = true,
  showDescriptions = false,

  keepMounted = false,

  disabled = false,

  ariaLabel = "Tabs",

  className,
  listClassName,
  triggerClassName,
  panelClassName,
}: TabsProps) {
  /* =========================================
     Component ID
  ========================================= */

  const componentId = useId();

  /* =========================================
     Normalize Tab Items
  ========================================= */

  const visibleItems = Array.from(
    new Map(
      items.map((item) => [
        item.id,
        item,
      ])
    ).values()
  ).filter(
    (item) =>
      !item.hidden &&
      item.id.trim() !== ""
  );

  const enabledItems =
    visibleItems.filter(
      (item) => !item.disabled
    );

  /* =========================================
     Controlled / Uncontrolled State
  ========================================= */

  const isControlled =
    value !== undefined;

  const [internalValue, setInternalValue] =
    useState(
      defaultValue ??
        enabledItems[0]?.id ??
        ""
    );

  const requestedValue = isControlled
    ? value
    : internalValue;

  const activeValue =
    enabledItems.some(
      (item) =>
        item.id === requestedValue
    )
      ? requestedValue
      : enabledItems[0]?.id ?? "";

  const [focusedValue, setFocusedValue] =
    useState("");

  const focusableValue =
    activationMode === "manual" &&
    enabledItems.some(
      (item) => item.id === focusedValue
    )
      ? focusedValue
      : activeValue;

  const isVertical =
    orientation === "vertical";

  /* =========================================
     Accessible Element IDs
  ========================================= */

  function getTriggerId(tabId: string) {
    return `${componentId}-tab-${encodeURIComponent(
      tabId
    )}`;
  }

  function getPanelId(tabId: string) {
    return `${componentId}-panel-${encodeURIComponent(
      tabId
    )}`;
  }

  /* =========================================
     Handle Tab Selection
  ========================================= */

  function handleSelect(tabId: string) {
    if (disabled) {
      return;
    }

    const item = enabledItems.find(
      (tab) => tab.id === tabId
    );

    if (!item) {
      return;
    }

    setFocusedValue(tabId);

    if (activeValue === tabId) {
      return;
    }

    if (!isControlled) {
      setInternalValue(tabId);
    }

    onChange?.(tabId);
  }

  /* =========================================
     Keyboard Navigation
  ========================================= */

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentId: string
  ) {
    if (
      disabled ||
      enabledItems.length === 0
    ) {
      return;
    }

    const currentIndex =
      enabledItems.findIndex(
        (item) => item.id === currentId
      );

    if (currentIndex === -1) {
      return;
    }

    let nextIndex = currentIndex;

    const nextKey = isVertical
      ? "ArrowDown"
      : "ArrowRight";

    const previousKey = isVertical
      ? "ArrowUp"
      : "ArrowLeft";

    switch (event.key) {
      case nextKey:
        nextIndex =
          (currentIndex + 1) %
          enabledItems.length;

        break;

      case previousKey:
        nextIndex =
          (
            currentIndex -
            1 +
            enabledItems.length
          ) % enabledItems.length;

        break;

      case "Home":
        nextIndex = 0;

        break;

      case "End":
        nextIndex =
          enabledItems.length - 1;

        break;

      case "Enter":
      case " ":
        event.preventDefault();

        handleSelect(currentId);

        return;

      default:
        return;
    }

    event.preventDefault();

    const nextItem =
      enabledItems[nextIndex];

    if (!nextItem) {
      return;
    }

    setFocusedValue(nextItem.id);

    const nextTrigger =
      document.getElementById(
        getTriggerId(nextItem.id)
      );

    nextTrigger?.focus();

    nextTrigger?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });

    if (
      activationMode === "automatic"
    ) {
      handleSelect(nextItem.id);
    }
  }

  /* =========================================
     Empty Tabs
  ========================================= */

  if (visibleItems.length === 0) {
    return null;
  }

  /* =========================================
     Render Tabs
  ========================================= */

  return (
    <div
      className={cn(
        "min-w-0",

        fullWidth && "w-full",

        isVertical
          ? "flex items-start gap-6"
          : "flex flex-col gap-4",

        className
      )}
    >
      {/* Tab List */}

      <div
        role="tablist"

        aria-label={ariaLabel}

        aria-orientation={orientation}

        aria-disabled={
          disabled || undefined
        }

        className={cn(
          "flex min-w-0",

          isVertical
            ? "shrink-0 flex-col"
            : "flex-row items-center",

          !isVertical &&
            alignmentClasses[align],

          listVariants[variant],

          variant === "underline" &&
            (
              isVertical
                ? "border-r"
                : "border-b"
            ),

          !isVertical &&
            scrollable &&
            "overflow-x-auto",

          !isVertical &&
            !scrollable &&
            "flex-wrap",

          fullWidth &&
            !isVertical &&
            "w-full",

          listClassName
        )}
      >
        {visibleItems.map((item) => {
          const isActive =
            activeValue === item.id;

          const isDisabled =
            disabled ||
            item.disabled === true;

          const Icon = item.icon;

          return (
            <button
              key={item.id}

              id={getTriggerId(item.id)}

              type="button"

              role="tab"

              aria-selected={isActive}

              aria-controls={
                getPanelId(item.id)
              }

              aria-disabled={
                isDisabled || undefined
              }

              disabled={isDisabled}

              tabIndex={
                !isDisabled &&
                focusableValue === item.id
                  ? 0
                  : -1
              }

              onClick={() =>
                handleSelect(item.id)
              }

              onFocus={() =>
                setFocusedValue(item.id)
              }

              onKeyDown={(event) =>
                handleKeyDown(
                  event,
                  item.id
                )
              }

              className={cn(
                "relative inline-flex",
                "shrink-0 items-center gap-2",
                "whitespace-nowrap",
                "transition-colors",
                "motion-reduce:transition-none",

                "focus-visible:z-10",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-inset",
                "focus-visible:ring-burgundy",

                sizeClasses[size],

                triggerVariants[variant].base,

                variant === "underline" &&
                  (
                    isVertical
                      ? "border-r-2"
                      : "border-b-2"
                  ),

                isActive
                  ? triggerVariants[variant].active
                  : triggerVariants[variant].inactive,

                isVertical
                  ? "w-full justify-start text-left"
                  : "justify-center",

                !isVertical &&
                  (
                    fullWidth ||
                    align === "stretch"
                  ) &&
                  "flex-1",

                isDisabled &&
                  "cursor-not-allowed opacity-50",

                item.className,

                triggerClassName
              )}
            >
              {/* Tab Icon */}

              {showIcons && Icon && (
                <Icon
                  size={iconSizes[size]}

                  className="shrink-0"

                  aria-hidden="true"
                />
              )}

              {/* Tab Label */}

              <span
                className={cn(
                  "min-w-0",

                  showDescriptions &&
                    item.description &&
                    "flex flex-col items-start"
                )}
              >
                <span>
                  {item.label}
                </span>

                {/* Tab Description */}

                {showDescriptions &&
                  item.description && (
                    <span
                      className={cn(
                        "mt-0.5 text-xs font-normal",

                        isActive &&
                          variant === "pills"
                          ? "text-white/80"
                          : "text-text-muted"
                      )}
                    >
                      {item.description}
                    </span>
                  )}
              </span>

              {/* Tab Badge */}

              {showBadges &&
                item.badge !== undefined && (
                  <span
                    className={cn(
                      "inline-flex min-w-5",
                      "items-center justify-center",
                      "rounded-full px-1.5 py-0.5",
                      "text-xs font-medium",

                      isActive &&
                        variant === "pills"
                        ? "bg-white/20 text-white"
                        : isActive
                          ? "bg-burgundy/10 text-burgundy"
                          : "bg-surface-muted text-text-muted"
                    )}
                  >
                    {item.badge}
                  </span>
                )}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}

<div
  className={cn(
    "min-w-0 flex-1",

    !isVertical && "w-full"
  )}
>
  {visibleItems.map((item) => (
    <TabPanel
      key={item.id}

      id={getPanelId(item.id)}

      active={
        activeValue === item.id
      }

      labelledBy={
        getTriggerId(item.id)
      }

      keepMounted={keepMounted}

      disabled={disabled}

      className={panelClassName}
    >
      {item.content}
    </TabPanel>
  ))}
</div>
    </div>
  );
}