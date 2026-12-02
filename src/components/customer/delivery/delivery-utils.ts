import type {
    CustomerAddress,
    DeliveryTimeSlot,
    FulfilmentSelection,
  } from "./types";
  
  /* =========================================
     Format Customer Address
  ========================================= */
  
  export function formatCustomerAddress(
    address: CustomerAddress
  ): string {
    return [
      address.addressLine1,
      address.addressLine2,
      address.city,
      address.district,
      address.postalCode,
      address.country,
    ]
      .filter(Boolean)
      .join(", ");
  }
  
  /* =========================================
     Validate Date
  ========================================= */
  
  export function isValidDateString(
    value: string
  ): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }
  
    const date = new Date(
      `${value}T00:00:00Z`
    );
  
    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }
  
  /* =========================================
     Get Current Sri Lankan Date
  ========================================= */
  
  export function getTodayDateString(
    date = new Date()
  ): string {
    const parts = new Intl.DateTimeFormat(
      "en-GB",
      {
        timeZone: "Asia/Colombo",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }
    ).formatToParts(date);
  
    const getPart = (type: string) =>
      parts.find(
        (part) => part.type === type
      )?.value ?? "";
  
    return [
      getPart("year"),
      getPart("month"),
      getPart("day"),
    ].join("-");
  }
  
  /* =========================================
     Add Calendar Days
  ========================================= */
  
  export function addCalendarDays(
    value: string,
    days: number
  ): string {
    if (
      !isValidDateString(value) ||
      !Number.isSafeInteger(days)
    ) {
      throw new RangeError(
        "Invalid date or number of days."
      );
    }
  
    const date = new Date(
      `${value}T00:00:00Z`
    );
  
    date.setUTCDate(
      date.getUTCDate() + days
    );
  
    return date.toISOString().slice(0, 10);
  }
  
  /* =========================================
     Minimum Fulfilment Date
  ========================================= */
  
  export function getMinimumDeliveryDate(
    leadDays = 1
  ): string {
    return addCalendarDays(
      getTodayDateString(),
      Math.max(
        0,
        Math.trunc(leadDays)
      )
    );
  }
  
  /* =========================================
     Format Fulfilment Date
  ========================================= */
  
  export function formatDeliveryDate(
    value: string
  ): string {
    if (!isValidDateString(value)) {
      return "Not selected";
    }
  
    return new Intl.DateTimeFormat(
      "en-LK",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }
    ).format(
      new Date(`${value}T00:00:00Z`)
    );
  }
  
  /* =========================================
     Validate Available Date
  ========================================= */
  
  export function isDeliveryDateAvailable(
    value: string,
    minDate?: string,
    maxDate?: string,
    unavailableDates: string[] = []
  ): boolean {
    if (!isValidDateString(value)) {
      return false;
    }
  
    if (minDate && value < minDate) {
      return false;
    }
  
    if (maxDate && value > maxDate) {
      return false;
    }
  
    return !unavailableDates.includes(value);
  }
  
  /* =========================================
     Validate Time Slot
  ========================================= */
  
  export function isTimeSlotAvailable(
    slot: DeliveryTimeSlot
  ): boolean {
    return (
      slot.isAvailable &&
      (
        slot.remainingCapacity === undefined ||
        slot.remainingCapacity > 0
      )
    );
  }
  
  /* =========================================
     Validate Fulfilment Selection
  ========================================= */
  
  export function validateFulfilmentSelection(
    selection: FulfilmentSelection
  ) {
    const errors: Partial<
      Record<keyof FulfilmentSelection, string>
    > = {};
  
    if (
      selection.method === "delivery" &&
      !selection.addressId
    ) {
      errors.addressId =
        "Please select a delivery address.";
    }
  
    if (
      selection.method === "pickup" &&
      !selection.pickupLocationId
    ) {
      errors.pickupLocationId =
        "Please select a pickup location.";
    }
  
    if (
      !isValidDateString(selection.date) ||
      selection.date < getTodayDateString()
    ) {
      errors.date =
        "Please select a valid date.";
    }
  
    if (!selection.timeSlotId) {
      errors.timeSlotId =
        "Please select a time slot.";
    }
  
    if (
      (selection.instructions?.length ?? 0) > 500
    ) {
      errors.instructions =
        "Instructions cannot exceed 500 characters.";
    }
  
    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }