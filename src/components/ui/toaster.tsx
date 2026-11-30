"use client";

import { Toaster as Sonner } from "sonner";

import {
  CircleCheck,
  CircleX,
  TriangleAlert,
  Info,
  LoaderCircle,
} from "lucide-react";

export function Toaster() {
  return (
    <Sonner
      theme="light"
      position="top-right"
      duration={4000}
      visibleToasts={4}
      closeButton
      expand={false}
      gap={12}
      offset={24}
      mobileOffset={16}
      icons={{
        success: <CircleCheck size={20} />,
        error: <CircleX size={20} />,
        warning: <TriangleAlert size={20} />,
        info: <Info size={20} />,
        loading: (
          <LoaderCircle
            size={20}
            className="animate-spin"
          />
        ),
      }}
      toastOptions={{
        unstyled: true,

        classNames: {
          toast: [
            "relative flex w-full items-start gap-3",
            "rounded-brand-lg",
            "border border-border",
            "bg-white",
            "px-4 py-4 pr-9",
            "shadow-brand-lg",
            "font-sans",
          ].join(" "),

          title: [
            "text-sm font-semibold",
            "leading-relaxed",
            "text-text-primary",
          ].join(" "),

          description: [
            "mt-1 text-xs",
            "leading-relaxed",
            "text-text-secondary",
          ].join(" "),

          content: "min-w-0 flex-1",

          icon: [
            "mt-0.5 flex h-9 w-9 shrink-0",
            "items-center justify-center",
            "rounded-full",
            "bg-blush text-burgundy",
          ].join(" "),

          success: [
            "border-l-4 border-l-success",
            "[&_[data-icon]]:bg-success-light",
            "[&_[data-icon]]:text-success",
          ].join(" "),

          error: [
            "border-l-4 border-l-danger",
            "[&_[data-icon]]:bg-danger-light",
            "[&_[data-icon]]:text-danger",
          ].join(" "),

          warning: [
            "border-l-4 border-l-warning",
            "[&_[data-icon]]:bg-warning-light",
            "[&_[data-icon]]:text-warning",
          ].join(" "),

          info: [
            "border-l-4 border-l-info",
            "[&_[data-icon]]:bg-info-light",
            "[&_[data-icon]]:text-info",
          ].join(" "),

          loading: [
            "border-l-4 border-l-burgundy",
            "[&_[data-icon]]:bg-blush",
            "[&_[data-icon]]:text-burgundy",
          ].join(" "),

          closeButton: [
            "absolute right-2 top-2",
            "flex h-6 w-6",
            "items-center justify-center",
            "rounded-full",
            "text-text-muted",
            "transition-colors",
            "hover:bg-blush",
            "hover:text-burgundy",
          ].join(" "),

          actionButton: [
            "rounded-brand-sm",
            "bg-burgundy",
            "px-3 py-2",
            "text-xs font-medium text-white",
            "hover:bg-burgundy-dark",
          ].join(" "),

          cancelButton: [
            "rounded-brand-sm",
            "border border-border",
            "bg-white",
            "px-3 py-2",
            "text-xs font-medium",
            "text-text-secondary",
            "hover:bg-surface-muted",
          ].join(" "),
        },
      }}
    />
  );
}