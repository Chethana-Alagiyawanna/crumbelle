"use client";

import Link from "next/link";

import {
  ChevronRight,
  LoaderCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Button,
} from "@/components/ui/button";

import type {
  AccountSettingRowProps,
} from "./types";

export function AccountSettingRow({
  setting,
  className,
}: AccountSettingRowProps) {
  const Icon = setting.icon;

  const isDisabled =
    setting.disabled || setting.isLoading;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-4 py-4 sm:flex-nowrap",
        className
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3">
        {Icon && (
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-brand-md",

              setting.danger
                ? "bg-danger-light text-danger"
                : "bg-blush text-burgundy"
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}

        <div className="min-w-0">
          <p
            className={cn(
              "text-sm font-medium",

              setting.danger
                ? "text-danger"
                : "text-text-primary"
            )}
          >
            {setting.title}
          </p>

          {setting.description && (
            <p className="mt-1 text-xs leading-relaxed text-text-muted">
              {setting.description}
            </p>
          )}
        </div>
      </div>

      <div className="shrink-0">
        {setting.type === "toggle" && (
          <button
            type="button"
            role="switch"
            aria-label={setting.title}
            aria-checked={
              Boolean(setting.checked)
            }
            disabled={
              isDisabled ||
              !setting.onChange
            }
            onClick={() =>
              setting.onChange?.(
                !setting.checked
              )
            }
            className={cn(
              "relative inline-flex h-7 w-12 items-center rounded-full transition-colors",
              "disabled:cursor-not-allowed disabled:opacity-50",

              setting.checked
                ? "bg-burgundy"
                : "bg-border"
            )}
          >
            <span
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none",

                setting.checked
                  ? "translate-x-6"
                  : "translate-x-1"
              )}
            >
              {setting.isLoading && (
                <LoaderCircle className="h-3 w-3 animate-spin text-burgundy motion-reduce:animate-none" />
              )}
            </span>
          </button>
        )}

        {setting.type === "action" && (
          <Button
            size="sm"
            variant={
              setting.danger
                ? "danger"
                : "outline"
            }
            disabled={
              isDisabled ||
              !setting.onAction
            }
            isLoading={setting.isLoading}
            onClick={setting.onAction}
          >
            {setting.actionLabel ?? "Manage"}
          </Button>
        )}

        {setting.type === "link" &&
          setting.href &&
          !isDisabled && (
            <Link
              href={setting.href}
              aria-label={
                setting.actionLabel ??
                setting.title
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-burgundy hover:underline"
            >
              {setting.actionLabel ??
                "Manage"}

              <ChevronRight className="h-4 w-4" />
            </Link>
          )}

        {setting.type === "link" &&
          isDisabled && (
            <span className="text-xs text-text-muted">
              Unavailable
            </span>
          )}

        {setting.type === "status" && (
          <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-text-secondary">
            {setting.value ?? "Not available"}
          </span>
        )}
      </div>
    </div>
  );
}