"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import type {
  CSSProperties,
  KeyboardEvent,
} from "react";



import {
    ChevronDown,
    LoaderCircle,
  } from "lucide-react";

import { cn } from "@/lib/utils";

import { DropdownMenuItem } from "./dropdown-menu-item";

import type {
  DropdownMenuProps,
  DropdownMenuItem as MenuItem,
  DropdownMenuSize,
} from "./types";

import { createPortal } from "react-dom";

import {
  useDropdownPosition,
} from "@/hooks/use-dropdown-position";

/* =========================================
   Size Configuration
========================================= */

const triggerSizes: Record<
  DropdownMenuSize,
  string
> = {
  sm: "min-h-8 px-3 py-1.5 text-xs",
  md: "min-h-10 px-4 py-2 text-sm",
  lg: "min-h-12 px-5 py-3 text-base",
};




/* =========================================
   Dimension Helper
========================================= */

function normalizeDimension(
  value?: string | number
) {
  if (typeof value === "number") {
    return `${Math.max(0, value)}px`;
  }

  return value;
}

/* =========================================
   Reusable Dropdown Menu
========================================= */

export function DropdownMenu({
  items = [],

  groups = [],

  trigger,

  triggerLabel = "Options",

  triggerIcon: TriggerIcon,

  open,

  defaultOpen = false,

  onOpenChange,

  align = "end",

  side = "bottom",

  size = "md",

  width,

  minWidth = 200,

  maxHeight = 360,

  offset = 8,

  disabled = false,

  isLoading = false,

  closeOnSelect = true,

  closeOnOutsideClick = true,

  closeOnEscape = true,

  showChevron = true,

  ariaLabel = "Options menu",

  className,

  triggerClassName,

  contentClassName,
}: DropdownMenuProps) {
  /* =========================================
     Component IDs and References
  ========================================= */

  const componentId = useId();

  const triggerId =
    `${componentId}-trigger`;

  const menuId =
    `${componentId}-menu`;

  const containerRef =
    useRef<HTMLDivElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const menuRef =
    useRef<HTMLDivElement>(null);

  const focusTargetRef =
    useRef<"first" | "last">("first");

  /* =========================================
     Controlled / Uncontrolled State
  ========================================= */

  const isControlled =
    open !== undefined;

  const [internalOpen, setInternalOpen] =
    useState(defaultOpen);

  const isDisabled =
    disabled || isLoading;

  const isOpen =
    !isDisabled &&
    (isControlled ? open : internalOpen);

    /* =========================================
   Dynamic Dropdown Positioning
========================================= */

const {
    style: dropdownPositionStyle,
    actualSide,
  } = useDropdownPosition({
    isOpen: Boolean(isOpen),
  
    triggerRef,
  
    menuRef,
  
    side,
  
    align,
  
    offset,
  
    viewportPadding: 12,
  });

  /* =========================================
     Update Open State
  ========================================= */

  function updateOpen(
    nextOpen: boolean
  ) {
    if (nextOpen && isDisabled) {
      return;
    }

    if (!isControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  }

  /* =========================================
     Restore Trigger Focus
  ========================================= */

  function restoreTriggerFocus() {
    triggerRef.current?.focus();
  }

  /* =========================================
     Open Menu
  ========================================= */

  function openMenu(
    focusTarget: "first" | "last" = "first"
  ) {
    if (isDisabled) {
      return;
    }

    focusTargetRef.current =
      focusTarget;

    updateOpen(true);
  }

  /* =========================================
     Close Menu
  ========================================= */

  function closeMenu(
    restoreFocus = false
  ) {
    updateOpen(false);

    if (restoreFocus) {
      restoreTriggerFocus();
    }
  }

  /* =========================================
     Focus Menu Items on Open
  ========================================= */

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const menu = menuRef.current;

    if (!menu) {
      return;
    }

    const menuItems =
      menu.querySelectorAll<HTMLElement>(
        '[data-menu-item="true"]:not([aria-disabled="true"])'
      );

    if (menuItems.length === 0) {
      menu.focus();

      return;
    }

    const target =
      focusTargetRef.current === "last"
        ? menuItems[menuItems.length - 1]
        : menuItems[0];

    target?.focus();
  }, [isOpen]);

  /* =========================================
     Outside Click Detection
  ========================================= */

  useEffect(() => {
    if (
      !isOpen ||
      !closeOnOutsideClick
    ) {
      return;
    }

    function handlePointerDown(
        event: PointerEvent
      ) {
        const target = event.target;
      
        if (!(target instanceof Node)) {
          return;
        }
      
        const isInsideContainer =
          containerRef.current?.contains(
            target
          );
      
        const isInsideMenu =
          menuRef.current?.contains(
            target
          );
      
        if (
          !isInsideContainer &&
          !isInsideMenu
        ) {
          if (!isControlled) {
            setInternalOpen(false);
          }
      
          onOpenChange?.(false);
        }
      }
      
      document.addEventListener(
        "pointerdown",
        handlePointerDown
      );
      
      return () => {
        document.removeEventListener(
          "pointerdown",
          handlePointerDown
        );
      };
      }, [
        isOpen,
        closeOnOutsideClick,
        isControlled,
        onOpenChange,
      ]);

  /* =========================================
     Trigger Keyboard Navigation
  ========================================= */

  function handleTriggerKeyDown(
    event: KeyboardEvent<HTMLButtonElement>
  ) {
    if (isDisabled) {
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        openMenu("first");

        break;

      case "ArrowUp":
        event.preventDefault();

        openMenu("last");

        break;

      case "Escape":
        if (isOpen && closeOnEscape) {
          event.preventDefault();

          event.stopPropagation();

          closeMenu(true);
        }

        break;

      default:
        break;
    }
  }

  /* =========================================
     Menu Keyboard Navigation
  ========================================= */

  function handleMenuKeyDown(
    event: KeyboardEvent<HTMLDivElement>
  ) {
    if (
      event.key === "Escape" &&
      closeOnEscape
    ) {
      event.preventDefault();

      event.stopPropagation();

      closeMenu(true);

      return;
    }

    if (event.key === "Tab") {
        closeMenu(true);
      
        return;
      }

    const menuItems = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        '[data-menu-item="true"]:not([aria-disabled="true"])'
      )
    );

    if (menuItems.length === 0) {
      return;
    }

    const currentIndex =
      menuItems.findIndex(
        (item) =>
          item === document.activeElement
      );

    let nextIndex = currentIndex;

    switch (event.key) {
      case "ArrowDown":
        nextIndex =
          (currentIndex + 1) %
          menuItems.length;

        break;

      case "ArrowUp":
        nextIndex =
          currentIndex <= 0
            ? menuItems.length - 1
            : currentIndex - 1;

        break;

      case "Home":
        nextIndex = 0;

        break;

      case "End":
        nextIndex =
          menuItems.length - 1;

        break;

      default: {
        /* First-character navigation */

        if (
          event.key.length !== 1 ||
          event.key === " " ||
          event.ctrlKey ||
          event.metaKey ||
          event.altKey
        ) {
          return;
        }

        const search =
          event.key.toLowerCase();

        const orderedItems = [
          ...menuItems.slice(
            currentIndex + 1
          ),

          ...menuItems.slice(
            0,
            currentIndex + 1
          ),
        ];

        const matchedItem =
          orderedItems.find((item) =>
            (
              item.dataset.menuLabel ?? ""
            )
              .toLowerCase()
              .startsWith(search)
          );

        if (matchedItem) {
          event.preventDefault();

          matchedItem.focus();
        }

        return;
      }
    }

    event.preventDefault();

    menuItems[nextIndex]?.focus();
  }

  /* =========================================
     Handle Item Selection
  ========================================= */

  function handleItemSelect(
    item: MenuItem
  ) {
    if (
      item.disabled ||
      item.hidden ||
      isDisabled
    ) {
      return;
    }

    const itemType =
      item.type ?? "action";

    if (
      itemType === "separator" ||
      itemType === "label"
    ) {
      return;
    }

    if (itemType === "checkbox") {
      item.onCheckedChange?.(
        !item.checked
      );
    }

    item.onClick?.();

    const shouldClose =
      item.closeOnSelect ??
      (
        itemType === "checkbox"
          ? false
          : closeOnSelect
      );

    if (shouldClose) {
      closeMenu(
        itemType !== "link"
      );
    }
  }

  /* =========================================
   Menu Positioning
========================================= */

const menuStyle: CSSProperties = {
    ...dropdownPositionStyle,
  
    width: normalizeDimension(width),
  
    minWidth: normalizeDimension(minWidth),
  
    maxWidth: "calc(100vw - 24px)",
  
    maxHeight: maxHeight !== undefined
      ? `min(${normalizeDimension(maxHeight)}, calc(100dvh - 24px))`
      : "calc(100dvh - 24px)",
  };

  /* =========================================
   Render Menu Item
========================================= */

function renderItem(
    item: MenuItem
  ) {
    return (
      <DropdownMenuItem
        key={item.id}
  
        item={item}
  
        size={size}
  
        onSelect={handleItemSelect}
      />
    );
  }
  /* =========================================
     Visible Menu Items
  ========================================= */

  const visibleItems =
    items.filter(
      (item) => !item.hidden
    );

  const visibleGroups =
    groups
      .map((group) => ({
        ...group,

        items: group.items.filter(
          (item) => !item.hidden
        ),
      }))
      .filter(
        (group) =>
          group.items.length > 0
      );

  const hasItems =
    visibleItems.length > 0 ||
    visibleGroups.length > 0;

  /* =========================================
     Render Dropdown Menu
  ========================================= */

  return (
    <div
      ref={containerRef}

      className={cn(
        "relative inline-flex",

        className
      )}
    >
      {/* Menu Trigger */}

      <button
        ref={triggerRef}

        id={triggerId}

        type="button"

        disabled={isDisabled}

        aria-label={ariaLabel}

        aria-haspopup="menu"

        aria-expanded={Boolean(isOpen)}

        aria-controls={
          isOpen ? menuId : undefined
        }

        aria-busy={
          isLoading || undefined
        }

        onClick={() => {
          if (isOpen) {
            closeMenu(false);
          } else {
            openMenu("first");
          }
        }}

        onKeyDown={
          handleTriggerKeyDown
        }

        className={cn(
          "inline-flex items-center",
          "justify-center gap-2",
          "rounded-brand-md",
          "border border-border",
          "bg-white font-medium",
          "text-text-primary",
          "transition-colors",

          "hover:border-burgundy/40",
          "hover:bg-surface-muted",

          "focus-visible:outline-none",
          "focus-visible:ring-2",
          "focus-visible:ring-burgundy",
          "focus-visible:ring-offset-2",

          triggerSizes[size],

          isOpen &&
            "border-burgundy text-burgundy",

          isDisabled &&
            "cursor-not-allowed opacity-50",

          triggerClassName
        )}
      >
        {isLoading ? (
          <LoaderCircle
            size={16}

            className="animate-spin"

            aria-hidden="true"
          />
        ) : (
          TriggerIcon && (
            <TriggerIcon
              size={16}

              aria-hidden="true"
            />
          )
        )}

        {trigger ?? (
          <span>{triggerLabel}</span>
        )}

        {showChevron && (
          <ChevronDown
            size={14}

            aria-hidden="true"

            className={cn(
              "shrink-0",
              "transition-transform",
              "motion-reduce:transition-none",

              isOpen && "rotate-180"
            )}
          />
        )}
      </button>

      {/* Dropdown Content */}

      {/* Dropdown Content */}

{isOpen &&
  typeof document !== "undefined" &&
  createPortal(
    <div
      ref={menuRef}

      id={menuId}

      role="menu"

      aria-labelledby={triggerId}

      aria-orientation="vertical"

      data-side={actualSide}

      tabIndex={-1}

      onKeyDown={handleMenuKeyDown}

      style={menuStyle}

      className={cn(
        "fixed z-[100]",

        "overflow-y-auto",

        "overscroll-contain",

        "rounded-brand-md",

        "border border-border",

        "bg-white p-1.5",

        "shadow-brand-lg",

        "focus:outline-none",

        contentClassName
      )}
    >
      {/* Ungrouped Menu Items */}

      {visibleItems.map(
        renderItem
      )}

      {/* Grouped Menu Items */}

      {visibleGroups.map(
        (group, index) => (
          <div
            key={group.id}

            role="group"

            aria-label={group.label}
          >
            {group.separator !== false &&
              (
                index > 0 ||
                visibleItems.length > 0
              ) && (
                <div
                  role="separator"

                  className="my-1 border-t border-border-light"
                />
              )}

            {group.label && (
              <div className="px-3 py-2 text-xs font-semibold text-text-muted">
                {group.label}
              </div>
            )}

            {group.items.map(
              renderItem
            )}
          </div>
        )
      )}

      {/* Empty Menu */}

      {!hasItems && (
        <div className="px-3 py-4 text-center text-sm text-text-muted">
          No options available
        </div>
      )}
    </div>,

    document.body
  )}

    </div>
  );
}