import type {
    RatingDistribution,
    RatingValue,
  } from "./types";
  
  export const RATING_VALUES: RatingValue[] = [
    1, 2, 3, 4, 5,
  ];
  
  export const RATING_DESCRIPTIONS: Record<
    RatingValue,
    string
  > = {
    1: "Very Poor",
    2: "Poor",
    3: "Average",
    4: "Good",
    5: "Excellent",
  };
  
  export function normalizeRating(
    rating: number
  ): number {
    if (!Number.isFinite(rating)) {
      return 0;
    }
  
    return Math.min(
      5,
      Math.max(0, rating)
    );
  }
  
  export function normalizeReviewCount(
    count: number
  ): number {
    if (!Number.isFinite(count)) {
      return 0;
    }
  
    return Math.max(
      0,
      Math.floor(count)
    );
  }
  
  export function calculateAverageRating(
    distribution: RatingDistribution
  ): number {
    let total = 0;
    let weightedTotal = 0;
  
    for (const rating of RATING_VALUES) {
      const count = normalizeReviewCount(
        distribution[rating]
      );
  
      total += count;
  
      weightedTotal += rating * count;
    }
  
    if (total === 0) {
      return 0;
    }
  
    return Math.round(
      (weightedTotal / total) * 10
    ) / 10;
  }
  
  export function calculateRatingPercentage(
    count: number,
    total: number
  ): number {
    const validTotal =
      normalizeReviewCount(total);
  
    if (validTotal === 0) {
      return 0;
    }
  
    return Math.min(
      100,
      (
        normalizeReviewCount(count) /
        validTotal
      ) * 100
    );
  }
  
  export function getRatingDescription(
    rating: number
  ): string {
    const value = Math.round(
      normalizeRating(rating)
    );
  
    if (value === 0) {
      return "Select a rating";
    }
  
    return RATING_DESCRIPTIONS[
      value as RatingValue
    ];
  }
  
  export function getCustomerInitials(
    name: string
  ): string {
    return (
      name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) =>
          part.charAt(0).toUpperCase()
        )
        .join("") || "?"
    );
  }