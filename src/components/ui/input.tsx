
"use client";

import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export const Input = forwardRef<
  HTMLInputElement,
  InputProps
>(
  (
    {
      className,
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = true,
      type = "text",
      id,
      required,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id || generatedId;

    const [showPassword, setShowPassword] =
      useState(false);

    const isPassword = type === "password";

    const inputType = isPassword
      ? showPassword
        ? "text"
        : "password"
      : type;

    const descriptionId = error
      ? `${inputId}-error`
      : helperText
        ? `${inputId}-helper`
        : undefined;

    return (
      <div
        className={cn(
          "flex flex-col gap-1.5",
          fullWidth && "w-full"
        )}
      >
        {label && (
          <label
            htmlFor={inputId}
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
          {leftIcon && (
            <span
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={inputType}
            required={required}
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={descriptionId}
            className={cn(
              "min-h-11 w-full rounded-brand-md",
              "border border-border bg-white",
              "px-3 py-2.5 text-sm",
              "text-text-primary",
              "placeholder:text-text-muted",
              "transition-colors duration-200",
              "focus:border-burgundy",
              "focus:outline-none",
              "focus:ring-2 focus:ring-burgundy/15",
              "disabled:cursor-not-allowed",
              "disabled:bg-surface-muted",
              "disabled:opacity-70",
              leftIcon && "pl-10",
              (rightIcon || isPassword) && "pr-11",
              error &&
                "border-danger focus:border-danger focus:ring-danger/15",
              className
            )}
            {...props}
          />

          {isPassword ? (
            <button
              type="button"
              disabled={disabled}
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-burgundy"
            >
              {showPassword ? (
                <EyeOff size={18} aria-hidden="true" />
              ) : (
                <Eye size={18} aria-hidden="true" />
              )}
            </button>
          ) : (
            rightIcon && (
              <span
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              >
                {rightIcon}
              </span>
            )
          )}
        </div>

        {error ? (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="text-xs text-danger"
          >
            {error}
          </p>
        ) : (
          helperText && (
            <p
              id={`${inputId}-helper`}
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

Input.displayName = "Input";
