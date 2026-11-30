"use client";

import { useRef, useState } from "react";

import {
  LoaderCircle,
  MoreHorizontal,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { notify } from "@/lib/toast";

import type {
  DataTableRowActionsProps,
  DataTableRowAction,
  DataTableActionVariant,
} from "./types";

/* =========================================
   Action Variant Configuration
========================================= */

const actionVariants: Record<
  DataTableActionVariant,
  string
> = {
  default:
    "text-text-muted hover:bg-surface-muted hover:text-text-primary",

  primary:
    "text-burgundy hover:bg-blush",

  danger:
    "text-danger hover:bg-danger-light",

  success:
    "text-success hover:bg-success-light",

  warning:
    "text-warning hover:bg-warning-light",
};

/* =========================================
   Data Table Row Actions
========================================= */

export function DataTableRowActions<T>({
  row,
  actions,
  className,
}: DataTableRowActionsProps<T>) {
  const [
    activeAction,
    setActiveAction,
  ] = useState<string | null>(null);

  const actionLock = useRef(false);

  /* =========================================
     Visible Actions
  ========================================= */

  const visibleActions = actions.filter(
    (action) => {
      const hidden =
        typeof action.hidden === "function"
          ? action.hidden(row)
          : action.hidden ?? false;

      return !hidden;
    }
  );

  /* =========================================
     Disabled State
  ========================================= */

  function isActionDisabled(
    action: DataTableRowAction<T>
  ): boolean {
    return typeof action.disabled ===
      "function"
      ? action.disabled(row)
      : action.disabled ?? false;
  }

  /* =========================================
     Action Handler
  ========================================= */

  async function handleAction(
    action: DataTableRowAction<T>
  ) {
    if (
      actionLock.current ||
      isActionDisabled(action)
    ) {
      return;
    }

    actionLock.current = true;

    setActiveAction(action.id);

    try {
      await action.onClick(row);
    } catch {
      notify.error(
        "Unable to complete action",
        {
          description:
            "Something went wrong. Please try again.",
        }
      );
    } finally {
      actionLock.current = false;

      setActiveAction(null);
    }
  }

  /* =========================================
     Empty Actions
  ========================================= */

  if (visibleActions.length === 0) {
    return (
      <div className="flex justify-end">
        <span className="text-sm text-text-muted">
          —
        </span>
      </div>
    );
  }

  /* =========================================
     Component Render
  ========================================= */

  return (
    <div
      role="group"
      aria-label="Row actions"
      className={cn(
        "flex items-center justify-end gap-1",
        className
      )}
      onClick={(event) =>
        event.stopPropagation()
      }
      onKeyDown={(event) =>
        event.stopPropagation()
      }
    >
      {visibleActions.map((action) => {
        const Icon =
          action.icon ?? MoreHorizontal;

        const isLoading =
          activeAction === action.id;

        const disabled =
          isActionDisabled(action) ||
          activeAction !== null;

        const variant =
          action.variant ?? "default";

        return (
          <div
            key={action.id}
            className="group relative shrink-0"
          >
            {/* Action Button */}

            <button
              type="button"
              disabled={disabled}
              aria-label={action.label}
              aria-busy={isLoading}
              onClick={(event) => {
                event.stopPropagation();

                void handleAction(action);
              }}
              className={cn(
                "inline-flex h-9 w-9",
                "items-center justify-center",
                "rounded-brand-md",
                "transition-colors duration-150",

                "focus-visible:outline-2",
                "focus-visible:outline-offset-2",
                "focus-visible:outline-burgundy",

                actionVariants[variant],

                disabled &&
                  "cursor-not-allowed opacity-50",

                isLoading &&
                  "cursor-wait opacity-100",

                action.className
              )}
            >
              {isLoading ? (
                <LoaderCircle
                  size={17}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="animate-spin motion-reduce:animate-none"
                />
              ) : (
                <Icon
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              )}
            </button>

            {/* Tooltip */}

            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none",
                "absolute bottom-full right-0",
                "z-30 mb-2",
                "whitespace-nowrap",
                "rounded-brand-sm",
                "bg-text-primary",
                "px-2.5 py-1.5",
                "text-xs font-medium text-white",
                "shadow-brand-sm",

                "invisible opacity-0",
                "transition-opacity duration-150",

                "group-hover:visible",
                "group-hover:opacity-100",

                "group-focus-within:visible",
                "group-focus-within:opacity-100"
              )}
            >
              {isLoading
                ? "Processing..."
                : action.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}