import { cn } from "@/lib/utils";

import type {
  AccountSectionProps,
} from "./types";

export function AccountSection({
  title,
  description,
  icon: Icon,
  action,
  children,
  footer,
  className,
  contentClassName,
}: AccountSectionProps) {
  return (
    <section
      className={cn(
        "min-w-0 overflow-hidden rounded-brand-lg border border-border bg-white shadow-brand-sm",
        className
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border-light p-5 sm:p-6">
        <div className="flex min-w-0 items-start gap-3">
          {Icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-brand-md bg-blush">
              <Icon className="h-5 w-5 text-burgundy" />
            </div>
          )}

          <div className="min-w-0">
            <h2 className="font-serif text-lg font-semibold text-burgundy sm:text-xl">
              {title}
            </h2>

            {description && (
              <p className="mt-1 text-xs leading-relaxed text-text-muted sm:text-sm">
                {description}
              </p>
            )}
          </div>
        </div>

        {action && (
          <div className="shrink-0">
            {action}
          </div>
        )}
      </header>

      <div
        className={cn(
          "p-5 sm:p-6",
          contentClassName
        )}
      >
        {children}
      </div>

      {footer && (
        <footer className="border-t border-border-light bg-surface-muted p-5 sm:p-6">
          {footer}
        </footer>
      )}
    </section>
  );
}