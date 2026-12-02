import type {
    FulfilmentMethod,
  } from "@/components/customer/checkout/summary/types";
  
  export type { FulfilmentMethod };
  
  export type AddressType =
    | "home"
    | "office"
    | "other";
  
  export interface CustomerAddress {
    id: string;
    label: string;
    type: AddressType;
    recipientName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    district?: string;
    postalCode?: string;
    country: string;
    isDefault?: boolean;
    isServiceable?: boolean;
  }
  
  export interface DeliveryMethodOption {
    id: FulfilmentMethod;
    title: string;
    description: string;
    fee?: number;
    estimatedTime?: string;
    isAvailable?: boolean;
    unavailableReason?: string;
  }
  
  export interface DeliveryTimeSlot {
    id: string;
    label: string;
    startTime: string;
    endTime: string;
    isAvailable: boolean;
    remainingCapacity?: number;
    additionalFee?: number;
  }
  
  export interface PickupLocation {
    id: string;
    name: string;
    address: string;
    city: string;
    phone?: string;
    openingHours?: string;
    instructions?: string;
    isAvailable?: boolean;
  }
  
  export interface FulfilmentSelection {
    method: FulfilmentMethod;
    addressId?: string;
    pickupLocationId?: string;
    date: string;
    timeSlotId?: string;
    instructions?: string;
  }
  
  export interface DeliveryMethodSelectorProps {
    options: DeliveryMethodOption[];
    value: FulfilmentMethod;
    onChange: (value: FulfilmentMethod) => void;
    disabled?: boolean;
    error?: string;
    className?: string;
  }
  
  export interface AddressCardProps {
    address: CustomerAddress;
    isSelected?: boolean;
    disabled?: boolean;
    showActions?: boolean;
    onSelect?: (address: CustomerAddress) => void;
    onEdit?: (address: CustomerAddress) => void;
    onDelete?: (address: CustomerAddress) => void;
    onSetDefault?: (address: CustomerAddress) => void;
    className?: string;
  }
  
  export interface AddressListProps {
    addresses: CustomerAddress[];
    selectedId?: string;
    isLoading?: boolean;
    disabled?: boolean;
    showActions?: boolean;
    onSelect?: (address: CustomerAddress) => void;
    onAddAddress?: () => void;
    onEdit?: (address: CustomerAddress) => void;
    onDelete?: (address: CustomerAddress) => void;
    onSetDefault?: (address: CustomerAddress) => void;
    className?: string;
  }
  
  export interface DeliveryDatePickerProps {
    value: string;
    onChange: (date: string) => void;
    minDate?: string;
    maxDate?: string;
    unavailableDates?: string[];
    method?: FulfilmentMethod;
    disabled?: boolean;
    required?: boolean;
    error?: string;
    className?: string;
  }
  
  export interface TimeSlotSelectorProps {
    slots: DeliveryTimeSlot[];
    selectedId?: string;
    onChange: (slot: DeliveryTimeSlot) => void;
    isLoading?: boolean;
    disabled?: boolean;
    showCapacity?: boolean;
    error?: string;
    className?: string;
  }
  
  export interface PickupLocationCardProps {
    location: PickupLocation;
    isSelected?: boolean;
    disabled?: boolean;
    onSelect?: (location: PickupLocation) => void;
    className?: string;
  }
  
  export interface DeliveryInstructionsProps {
    value: string;
    onChange: (value: string) => void;
    method?: FulfilmentMethod;
    maxLength?: number;
    disabled?: boolean;
    error?: string;
    className?: string;
  }
  
  export interface FulfilmentSummaryProps {
    method: FulfilmentMethod;
    address?: CustomerAddress;
    pickupLocation?: PickupLocation;
    date?: string;
    timeSlot?: DeliveryTimeSlot;
    instructions?: string;
    fee?: number;
    onEdit?: () => void;
    className?: string;
  }