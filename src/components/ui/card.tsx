
import {
    forwardRef,
    type HTMLAttributes,
  } from "react";
  
  import { cn } from "@/lib/utils";
  
  export type CardVariant =
    | "default"
    | "elevated"
    | "outline"
    | "soft";
  
  export interface CardProps
    extends HTMLAttributes<HTMLDivElement> {
    variant?: CardVariant;
    hoverable?: boolean;
  }
  
  const variants: Record<CardVariant, string> = {
    default:
      "border border-border bg-white shadow-brand-sm",
  
    elevated:
      "border border-transparent bg-white shadow-brand-md",
  
    outline:
      "border border-gold bg-transparent",
  
    soft:
      "border border-transparent bg-blush",
  };
  
  /* Main card container */
  
  export const Card = forwardRef<
    HTMLDivElement,
    CardProps
  >(
    (
      {
        className,
        variant = "default",
        hoverable = false,
        ...props
      },
      ref
    ) => {
      return (
        <div
          ref={ref}
          className={cn(
            "rounded-brand-lg text-text-primary",
            "transition-all duration-200",
            variants[variant],
            hoverable &&
              "hover:-translate-y-1 hover:shadow-brand-lg",
            className
          )}
          {...props}
        />
      );
    }
  );
  
  Card.displayName = "Card";
  
  /* Card header */
  
  export const CardHeader = forwardRef<
    HTMLDivElement,
    HTMLAttributes<HTMLDivElement>
  >(({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col gap-1.5 p-5 sm:p-6",
        className
      )}
      {...props}
    />
  ));
  
  CardHeader.displayName = "CardHeader";
  
  /* Card title */
  
  export const CardTitle = forwardRef<
    HTMLHeadingElement,
    HTMLAttributes<HTMLHeadingElement>
  >(({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "font-serif text-xl font-semibold",
        "leading-tight text-burgundy",
        className
      )}
      {...props}
    />
  ));
  
  CardTitle.displayName = "CardTitle";
  
  /* Card description */
  
  export const CardDescription = forwardRef<
    HTMLParagraphElement,
    HTMLAttributes<HTMLParagraphElement>
  >(({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        "text-sm leading-relaxed text-text-secondary",
        className
      )}
      {...props}
    />
  ));
  
  CardDescription.displayName = "CardDescription";
  
  /* Card content */
  
  export const CardContent = forwardRef<
    HTMLDivElement,
    HTMLAttributes<HTMLDivElement>
  >(({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "p-5 sm:p-6",
        className
      )}
      {...props}
    />
  ));
  
  CardContent.displayName = "CardContent";
  
  /* Card footer */
  
  export const CardFooter = forwardRef<
    HTMLDivElement,
    HTMLAttributes<HTMLDivElement>
  >(({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-wrap items-center gap-3",
        "p-5 pt-0 sm:p-6 sm:pt-0",
        className
      )}
      {...props}
    />
  ));
  
  CardFooter.displayName = "CardFooter";
  