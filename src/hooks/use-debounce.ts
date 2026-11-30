"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  DEFAULT_DEBOUNCE_DELAY,
} from "@/components/ui/filters/filter-utils";

/* =========================================
   Normalize Debounce Delay
========================================= */

function normalizeDelay(
  delay: number
): number {
  if (!Number.isFinite(delay)) {
    return DEFAULT_DEBOUNCE_DELAY;
  }

  return Math.min(
    Math.max(0, Math.floor(delay)),
    2147483647
  );
}

/* =========================================
   Reusable Debounce Hook
========================================= */

export function useDebounce<T>(
  value: T,
  delay: number = DEFAULT_DEBOUNCE_DELAY
): T {
  const [debouncedValue, setDebouncedValue] =
    useState<T>(() => value);

  const normalizedDelay =
    normalizeDelay(delay);

  useEffect(() => {
    const timeoutId = window.setTimeout(
      () => {
        setDebouncedValue(() => value);
      },
      normalizedDelay
    );

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [value, normalizedDelay]);

  return debouncedValue;
}