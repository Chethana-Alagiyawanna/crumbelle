"use client";

import {
  forwardRef,
  useId,
  type SelectHTMLAttributes,
} from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
}

export const Select = forwardRef<
  HTMLSelectElement,
  SelectProps
>(
  (
    {
      id,
      label,
      options,
      placeholder = "Select an option",
      error,
      helperText,
      fullWidth = true,
      required,
      disabled,
      className,
      value,
      defaultValue,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;

    const errorId = `${selectId}-error`;
    const helperId = `${selectId}-helper`;

    const describedBy = [
      props["aria-describedby"],
      error ? errorId : helperText ? helperId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    return (
      <div
        className={cn(
          "flex flex-col gap-1.5",
          fullWidth && "w-full"
        )}
      >
        {label && (
          <label
            htmlFor={selectId}
            className="text-sm font-medium text-text-primary"
          >
            {label}

            {required && (
              <span className="ml-1 text-danger">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative">
          <select
            {...props}
            ref={ref}
            id={selectId}
            required={required}
            disabled={disabled}
            value={value}
            defaultValue={
              value === undefined
                ? defaultValue ?? ""
                : undefined
            }
            aria-invalid={
              error ? true : props["aria-invalid"]
            }
            aria-describedby={describedBy}
            className={cn(
              "h-11 w-full appearance-none",
              "rounded-brand-md border bg-white",
              "px-3.5 pr-10 text-sm",
              "text-text-primary",
              "transition-colors duration-150",
              "outline-none",
              "focus:border-burgundy",
              "focus:ring-2 focus:ring-burgundy/15",
              "disabled:cursor-not-allowed",
              "disabled:bg-surface-muted",
              "disabled:opacity-60",
              error
                ? "border-danger focus:border-danger focus:ring-danger/15"
                : "border-border hover:border-gold",
              className
            )}
          >
            <option value="" disabled>
              {placeholder}
            </option>

            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={17}
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute",
              "right-3.5 top-1/2 -translate-y-1/2",
              error
                ? "text-danger"
                : "text-text-muted"
            )}
          />
        </div>

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="text-xs text-danger"
          >
            {error}
          </p>
        ) : (
          helperText && (
            <p
              id={helperId}
              className="text-xs text-text-muted"
            >
              {helperText}
            </p>
          )
        )}
      </div>
    );
  }
);

Select.displayName = "Select";