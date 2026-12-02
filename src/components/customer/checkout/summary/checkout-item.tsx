import {
    cn,
    formatCurrency,
  } from "@/lib/utils";
  
  import {
    ProductGalleryImage,
  } from "@/components/customer/cakes/gallery/product-gallery-image";
  
  import {
    calculateCartItemTotal,
  } from "@/components/customer/cart/cart-utils";
  
  import type {
    CheckoutItemProps,
  } from "./types";
  
  export function CheckoutItem({
    item,
  
    showImage = true,
  
    showOptions = true,
  
    className,
  }: CheckoutItemProps) {
    const itemTotal =
      calculateCartItemTotal(item);
  
    return (
      <article
        className={cn(
          "flex items-start gap-3",
  
          className
        )}
      >
        {/* Product Image */}
  
        {showImage && (
          <div className="relative h-16 w-16 shrink-0">
            <ProductGalleryImage
              src={item.imageUrl}
              alt={
                item.imageAlt ??
                item.name
              }
              className="rounded-brand-md border border-border"
            />
  
            <span
              aria-label={`Quantity: ${item.quantity}`}
              className="absolute -right-1.5 -top-1.5 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] font-semibold text-white"
            >
              {item.quantity}
            </span>
          </div>
        )}
  
        {/* Product Information */}
  
        <div className="min-w-0 flex-1 space-y-1">
          <p className="break-words text-sm font-medium text-text-primary">
            {item.name}
          </p>
  
          {item.weight && (
            <p className="text-xs text-text-muted">
              {item.weight}
            </p>
          )}
  
          {item.isCustomCake && (
            <p className="text-xs font-medium text-burgundy">
              Custom Cake
            </p>
          )}
  
          {showOptions &&
            item.options?.map(
              (option, index) => (
                <p
                  key={`${option.label}-${index}`}
                  className="break-words text-xs text-text-muted"
                >
                  {option.label}:{" "}
                  {option.value}
                </p>
              )
            )}
  
          {showOptions &&
            item.customization && (
              <p className="break-words text-xs text-text-muted">
                {item.customization}
              </p>
            )}
  
          <p className="text-xs text-text-muted">
            {item.quantity} ×{" "}
            {formatCurrency(item.price)}
          </p>
        </div>
  
        {/* Product Total */}
  
        <span className="shrink-0 text-right text-sm font-semibold text-burgundy">
          {formatCurrency(itemTotal)}
        </span>
      </article>
    );
  }