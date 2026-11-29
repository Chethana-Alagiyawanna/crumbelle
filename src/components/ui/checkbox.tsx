"use client";

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: ReactNode;
  description?: string;
  error?: string;
}

export const Checkbox = forwardRef<
  HTMLInputElement,
  CheckboxProps
>(
  (
    {
      id,
      label,
      description,
      error,
      required,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const checkboxId = id ?? generatedId;

    const descriptionId = `${checkboxId}-description`;
    const errorId = `${checkboxId}-error`;

    const describedBy = [
      props["aria-describedby"],
      description ? descriptionId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    return (
      <div className="flex flex-col gap-1.5">
        <div
          className={cn(
            "flex items-start gap-3",
            disabled && "opacity-60"
          )}
        >
          <div className="relative mt-0.5 h-5 w-5 shrink-0">
            <input
              {...props}
              ref={ref}
              id={checkboxId}
              type="checkbox"
              required={required}
              disabled={disabled}
              aria-invalid={
                error ? true : props["aria-invalid"]
              }
              aria-describedby={describedBy}
              className={cn(
                "peer h-5 w-5 appearance-none",
                "rounded-[5px] border bg-white",
                "cursor-pointer transition-all duration-150",
                "checked:border-burgundy",
                "checked:bg-burgundy",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-burgundy/30",
                "focus-visible:ring-offset-2",
                "disabled:cursor-not-allowed",
                "disabled:bg-surface-muted",
                "disabled:checked:bg-burgundy/60",
                error
                  ? "border-danger"
                  : "border-border hover:border-burgundy",
                className
              )}
            />

            <Check
              size={14}
              strokeWidth={3}
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute",
                "left-1/2 top-1/2",
                "-translate-x-1/2 -translate-y-1/2",
                "text-white opacity-0",
                "transition-opacity duration-150",
                "peer-checked:opacity-100"
              )}
            />
          </div>

          {(label || description) && (
            <div className="min-w-0 flex-1">
              {label && (
                <label
                  htmlFor={checkboxId}
                  className={cn(
                    "text-sm font-medium text-text-primary",
                    disabled
                      ? "cursor-not-allowed"
                      : "cursor-pointer"
                  )}
                >
                  {label}

                  {required && (
                    <span className="ml-1 text-danger">
                      *
                    </span>
                  )}
                </label>
              )}

              {description && (
                <p
                  id={descriptionId}
                  className="mt-0.5 text-xs leading-relaxed text-text-muted"
                >
                  {description}
                </p>
              )}
            </div>
          )}
        </div>

        {error && (
          <p
            id={errorId}
            role="alert"
            className="pl-8 text-xs text-danger"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";