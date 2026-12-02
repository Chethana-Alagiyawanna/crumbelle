import type {
    Promotion,
    PromotionTheme,
  } from "./types";
  
  export const PROMOTION_THEME_CLASSES:
    Record<PromotionTheme, string> = {
      burgundy:
        "bg-burgundy text-white",
  
      gold:
        "bg-gold-light text-burgundy-dark",
  
      blush:
        "bg-blush text-burgundy",
  
      ivory:
        "bg-ivory text-burgundy",
    };
  
  export function isPromotionActive(
    promotion: Promotion,
    now: Date = new Date()
  ): boolean {
    if (promotion.isActive === false) {
      return false;
    }
  
    const currentTime = now.getTime();
  
    if (!Number.isFinite(currentTime)) {
      return false;
    }
  
    if (promotion.startsAt) {
      const start = new Date(
        promotion.startsAt
      ).getTime();
  
      if (
        !Number.isFinite(start) ||
        currentTime < start
      ) {
        return false;
      }
    }
  
    if (promotion.endsAt) {
      const end = new Date(
        promotion.endsAt
      ).getTime();
  
      if (
        !Number.isFinite(end) ||
        currentTime >= end
      ) {
        return false;
      }
    }
  
    return true;
  }
  
  export function formatPromotionExpiry(
    value: string
  ): string {
    const date = new Date(value);
  
    if (!Number.isFinite(date.getTime())) {
      return "";
    }
  
    return new Intl.DateTimeFormat(
      "en-LK",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Colombo",
      }
    ).format(date);
  }