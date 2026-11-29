"use client";

import {
  forwardRef,
  useId,
  useState,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  showCharacterCount?: boolean;
  resize?: "none" | "vertical" | "horizontal" | "both";
}

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaProps
>(
  (
    {
      id,
      label,
      error,
      helperText,
      fullWidth = true,
      showCharacterCount = false,
      resize = "vertical",
      required,
      disabled,
      className,
      rows = 4,
      maxLength,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    const errorId = `${textareaId}-error`;
    const helperId = `${textareaId}-helper`;
    const countId = `${textareaId}-count`;

    const [internalCount, setInternalCount] = useState(
      String(defaultValue ?? "").length
    );

    const characterCount =
      value !== undefined
        ? String(value).length
        : internalCount;

    const describedBy = [
      props["aria-describedby"],
      error ? errorId : helperText ? helperId : undefined,
      showCharacterCount ? countId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    const resizeClasses = {
      none: "resize-none",
      vertical: "resize-y",
      horizontal: "resize-x",
      both: "resize",
    };

    return (
      <div
        className={cn(
          "flex flex-col gap-1.5",
          fullWidth && "w-full"
        )}
      >
        {label && (
          <label
            htmlFor={textareaId}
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

        <textarea
          {...props}
          ref={ref}
          id={textareaId}
          rows={rows}
          required={required}
          disabled={disabled}
          maxLength={maxLength}
          value={value}
          defaultValue={
            value === undefined
              ? defaultValue
              : undefined
          }
          aria-invalid={
            error ? true : props["aria-invalid"]
          }
          aria-describedby={describedBy}
          onChange={(event) => {
            setInternalCount(event.target.value.length);
            onChange?.(event);
          }}
          className={cn(
            "min-h-24 w-full",
            "rounded-brand-md border bg-white",
            "px-3.5 py-3 text-sm",
            "text-text-primary leading-relaxed",
            "placeholder:text-text-muted",
            "transition-colors duration-150",
            "outline-none",
            "focus:border-burgundy",
            "focus:ring-2 focus:ring-burgundy/15",
            "disabled:cursor-not-allowed",
            "disabled:bg-surface-muted",
            "disabled:opacity-60",
            resizeClasses[resize],
            error
              ? "border-danger focus:border-danger focus:ring-danger/15"
              : "border-border hover:border-gold",
            className
          )}
        />

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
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

          {showCharacterCount && (
            <span
              id={countId}
              className={cn(
                "shrink-0 text-xs tabular-nums",
                maxLength !== undefined &&
                  characterCount >= maxLength
                  ? "text-burgundy"
                  : "text-text-muted"
              )}
            >
              {characterCount}
              {maxLength !== undefined
                ? ` / ${maxLength}`
                : " characters"}
            </span>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";