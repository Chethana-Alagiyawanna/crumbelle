"use client";

import {
  useLayoutEffect,
  useState,
} from "react";

import type {
  RefObject,
  CSSProperties,
} from "react";

import type {
  DropdownMenuAlign,
  DropdownMenuSide,
} from "@/components/ui/dropdown-menu/types";

/* =========================================
   Hook Options
========================================= */

export interface UseDropdownPositionOptions {
  isOpen: boolean;

  triggerRef: RefObject<HTMLElement | null>;

  menuRef: RefObject<HTMLElement | null>;

  side?: DropdownMenuSide;

  align?: DropdownMenuAlign;

  offset?: number;

  viewportPadding?: number;
}

/* =========================================
   Position Result
========================================= */

interface DropdownPosition {
  top: number;

  left: number;

  side: DropdownMenuSide;

  ready: boolean;
}

/* =========================================
   Dropdown Position Hook
========================================= */

export function useDropdownPosition({
  isOpen,

  triggerRef,

  menuRef,

  side = "bottom",

  align = "end",

  offset = 8,

  viewportPadding = 12,
}: UseDropdownPositionOptions) {
  const [position, setPosition] =
    useState<DropdownPosition>({
      top: 0,
      left: 0,
      side,
      ready: false,
    });

  useLayoutEffect(() => {
    if (!isOpen) {
      return;
    }

    function updatePosition() {
      const trigger = triggerRef.current;

      const menu = menuRef.current;

      if (!trigger || !menu) {
        return;
      }

      const triggerRect =
        trigger.getBoundingClientRect();

      const menuRect =
        menu.getBoundingClientRect();

      const viewportWidth =
        window.innerWidth;

      const viewportHeight =
        window.innerHeight;

      const menuWidth =
        menuRect.width;

      const menuHeight =
        menuRect.height;

      const availableSpace = {
        top:
          triggerRect.top -
          offset -
          viewportPadding,

        bottom:
          viewportHeight -
          triggerRect.bottom -
          offset -
          viewportPadding,

        left:
          triggerRect.left -
          offset -
          viewportPadding,

        right:
          viewportWidth -
          triggerRect.right -
          offset -
          viewportPadding,
      };

      const oppositeSides: Record<
        DropdownMenuSide,
        DropdownMenuSide
      > = {
        top: "bottom",

        bottom: "top",

        left: "right",

        right: "left",
      };

      let actualSide = side;

      const oppositeSide =
        oppositeSides[side];

      const requiredSpace =
        side === "top" ||
        side === "bottom"
          ? menuHeight
          : menuWidth;

      /* Automatic Direction Flip */

      if (
        availableSpace[side] <
          requiredSpace &&
        availableSpace[oppositeSide] >
          availableSpace[side]
      ) {
        actualSide = oppositeSide;
      }

      let top = 0;

      let left = 0;

      /* Vertical Positioning */

      if (
        actualSide === "top" ||
        actualSide === "bottom"
      ) {
        top =
          actualSide === "bottom"
            ? triggerRect.bottom + offset
            : triggerRect.top -
              menuHeight -
              offset;

        switch (align) {
          case "start":
            left = triggerRect.left;
            break;

          case "center":
            left =
              triggerRect.left +
              triggerRect.width / 2 -
              menuWidth / 2;
            break;

          case "end":
            left =
              triggerRect.right -
              menuWidth;
            break;
        }
      }

      /* Horizontal Positioning */

      if (
        actualSide === "left" ||
        actualSide === "right"
      ) {
        left =
          actualSide === "right"
            ? triggerRect.right + offset
            : triggerRect.left -
              menuWidth -
              offset;

        switch (align) {
          case "start":
            top = triggerRect.top;
            break;

          case "center":
            top =
              triggerRect.top +
              triggerRect.height / 2 -
              menuHeight / 2;
            break;

          case "end":
            top =
              triggerRect.bottom -
              menuHeight;
            break;
        }
      }

      /* Keep Menu Inside Viewport */

      left = Math.max(
        viewportPadding,

        Math.min(
          left,

          viewportWidth -
            menuWidth -
            viewportPadding
        )
      );

      top = Math.max(
        viewportPadding,

        Math.min(
          top,

          viewportHeight -
            menuHeight -
            viewportPadding
        )
      );

      setPosition((previous) => {
        if (
          previous.top === top &&
          previous.left === left &&
          previous.side === actualSide &&
          previous.ready
        ) {
          return previous;
        }

        return {
          top,
          left,
          side: actualSide,
          ready: true,
        };
      });
    }

    updatePosition();

    /* Update Position on Scroll and Resize */

    window.addEventListener(
      "resize",
      updatePosition
    );

    window.addEventListener(
      "scroll",
      updatePosition,
      true
    );

    /* Observe Element Size Changes */

    const observer =
      new ResizeObserver(updatePosition);

    if (triggerRef.current) {
      observer.observe(
        triggerRef.current
      );
    }

    if (menuRef.current) {
      observer.observe(
        menuRef.current
      );
    }

    return () => {
      window.removeEventListener(
        "resize",
        updatePosition
      );

      window.removeEventListener(
        "scroll",
        updatePosition,
        true
      );

      observer.disconnect();
    };
  }, [
    isOpen,
    triggerRef,
    menuRef,
    side,
    align,
    offset,
    viewportPadding,
  ]);

  const style: CSSProperties = {
    position: "fixed",

    top: position.top,

    left: position.left,

    visibility:
      position.ready && isOpen
        ? "visible"
        : "hidden",
  };

  return {
    style,

    actualSide: position.side,

    isPositioned:
      position.ready && isOpen,
  };
}