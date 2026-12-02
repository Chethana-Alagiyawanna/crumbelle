import type {
    CustomerProfile,
    CustomerProfileFormData,
    CustomerProfileErrors,
  } from "./types";
  
  export function getCustomerFullName(
    customer: Pick<
      CustomerProfile,
      "firstName" | "lastName"
    >
  ): string {
    return [
      customer.firstName,
      customer.lastName,
    ]
      .map((name) => name.trim())
      .filter(Boolean)
      .join(" ") || "Customer";
  }
  
  export function getAccountInitials(
    name: string
  ): string {
    const parts = name
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  
    if (parts.length === 0) {
      return "C";
    }
  
    if (parts.length === 1) {
      return Array.from(parts[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
    }
  
    return (
      Array.from(parts[0])[0] +
      Array.from(parts[parts.length - 1])[0]
    ).toUpperCase();
  }
  
  export function formatMembershipDate(
    value: string
  ): string {
    const date = new Date(value);
  
    if (Number.isNaN(date.getTime())) {
      return "Not available";
    }
  
    return new Intl.DateTimeFormat(
      "en-LK",
      {
        month: "long",
        year: "numeric",
        timeZone: "Asia/Colombo",
      }
    ).format(date);
  }
  
  export function normalizeCustomerPhone(
    phone: string
  ): string {
    const cleaned = phone.replace(
      /[\s()-]/g,
      ""
    );
  
    if (/^0\d{9}$/.test(cleaned)) {
      return `+94${cleaned.slice(1)}`;
    }
  
    if (/^94\d{9}$/.test(cleaned)) {
      return `+${cleaned}`;
    }
  
    return cleaned;
  }
  
  export function isValidCustomerPhone(
    phone: string
  ): boolean {
    return /^\+94[1-9]\d{8}$/.test(
      normalizeCustomerPhone(phone)
    );
  }
  
  export function getProfileFormData(
    customer: CustomerProfile
  ): CustomerProfileFormData {
    return {
      firstName: customer.firstName,
      lastName: customer.lastName,
      phone: customer.phone ?? "",
    };
  }
  
  export function normalizeProfileFormData(
    data: CustomerProfileFormData
  ): CustomerProfileFormData {
    return {
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      phone: normalizeCustomerPhone(
        data.phone.trim()
      ),
    };
  }
  
  export function validateProfileForm(
    data: CustomerProfileFormData
  ) {
    const normalized =
      normalizeProfileFormData(data);
  
    const errors: CustomerProfileErrors = {};
  
    if (!normalized.firstName) {
      errors.firstName =
        "First name is required.";
    } else if (
      normalized.firstName.length > 60
    ) {
      errors.firstName =
        "First name cannot exceed 60 characters.";
    }
  
    if (!normalized.lastName) {
      errors.lastName =
        "Last name is required.";
    } else if (
      normalized.lastName.length > 60
    ) {
      errors.lastName =
        "Last name cannot exceed 60 characters.";
    }
  
    if (
      normalized.phone &&
      !isValidCustomerPhone(normalized.phone)
    ) {
      errors.phone =
        "Enter a valid Sri Lankan phone number.";
    }
  
    return {
      isValid:
        Object.keys(errors).length === 0,
      errors,
      data: normalized,
    };
  }