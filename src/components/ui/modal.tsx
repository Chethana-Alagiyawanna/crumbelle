"use client";

import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  showCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  isLoading?: boolean;
  className?: string;
  contentClassName?: string;
}

const modalSizes = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  showCloseButton = true,
  closeOnBackdrop = true,
  closeOnEscape = true,
  isLoading = false,
  className,
  contentClassName,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const generatedId = useId();

  const titleId = `${generatedId}-title`;
  const descriptionId = `${generatedId}-description`;

  // Synchronize the native dialog with React state.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Prevent background scrolling while open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  function handleClose() {
    if (!isLoading) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={
        description ? descriptionId : undefined
      }
      aria-modal="true"
      aria-busy={isLoading}
      onCancel={(event) => {
        event.preventDefault();

        if (closeOnEscape && !isLoading) {
          onClose();
        }
      }}
      onClick={(event) => {
        if (
          event.target === event.currentTarget &&
          closeOnBackdrop &&
          !isLoading
        ) {
          onClose();
        }
      }}
      className={cn(
        "fixed inset-0 m-auto",
        "w-[calc(100%-2rem)]",
        "max-h-[calc(100dvh-2rem)]",
        "overflow-hidden",
        "rounded-brand-xl",
        "border border-border",
        "bg-white p-0",
        "text-text-primary",
        "shadow-brand-lg",
        "backdrop:bg-black/45",
        "backdrop:backdrop-blur-[2px]",
        modalSizes[size],
        className
      )}
    >
      <div
        className={cn(
          "flex max-h-[calc(100dvh-2rem-2px)]",
          "flex-col"
        )}
      >
        {/* Modal header */}
        <header
          className={cn(
            "flex shrink-0 items-start",
            "justify-between gap-4",
            "border-b border-border",
            "px-5 py-5 sm:px-6"
          )}
        >
          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="text-xl sm:text-2xl"
            >
              {title}
            </h2>

            {description && (
              <p
                id={descriptionId}
                className="mt-2 text-sm leading-relaxed text-text-muted"
              >
                {description}
              </p>
            )}
          </div>

          {showCloseButton && (
            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              aria-label="Close dialog"
              className={cn(
                "flex h-9 w-9 shrink-0",
                "items-center justify-center",
                "rounded-brand-md",
                "text-text-muted",
                "transition-colors",
                "hover:bg-blush",
                "hover:text-burgundy",
                "disabled:cursor-not-allowed",
                "disabled:opacity-50"
              )}
            >
              <X size={20} />
            </button>
          )}
        </header>

        {/* Scrollable modal content */}
        <div
          className={cn(
            "min-h-0 flex-1",
            "overflow-y-auto overscroll-contain",
            "px-5 py-6 sm:px-6",
            contentClassName
          )}
        >
          {children}
        </div>

        {/* Optional modal footer */}
        {footer && (
          <footer
            className={cn(
              "flex shrink-0 flex-wrap",
              "items-center justify-end gap-3",
              "border-t border-border",
              "bg-surface-muted/40",
              "px-5 py-4 sm:px-6"
            )}
          >
            {footer}
          </footer>
        )}
      </div>
    </dialog>
  );
}