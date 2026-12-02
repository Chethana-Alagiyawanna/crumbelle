import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  createdAt: string;
  isEmailVerified?: boolean;
}

export interface CustomerProfileFormData {
  firstName: string;
  lastName: string;
  phone: string;
}

export type CustomerProfileErrors = Partial<
  Record<keyof CustomerProfileFormData, string>
>;

export type CustomerAvatarSize =
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl";

export interface CustomerAvatarProps {
  name: string;
  imageUrl?: string;
  size?: CustomerAvatarSize;
  className?: string;
}

export interface CustomerProfileCardProps {
  customer: CustomerProfile;
  variant?: "default" | "compact";
  onEdit?: () => void;
  className?: string;
}

export interface AccountNavigationItem {
  id: string;
  label: string;
  href?: string;
  icon: LucideIcon;
  badge?: number;
  disabled?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

export interface AccountNavigationProps {
  items?: AccountNavigationItem[];
  activePath?: string;
  orientation?: "vertical" | "horizontal";
  onLogout?: () => void;
  className?: string;
}

export interface AccountStatistic {
  id: string;
  label: string;
  value: number | string;
  icon: LucideIcon;
  description?: string;
  href?: string;
}

export interface AccountStatCardProps {
  statistic: AccountStatistic;
  className?: string;
}

export interface AccountStatsProps {
  totalOrders: number;
  activeOrders: number;
  wishlistCount: number;
  savedAddresses: number;
  isLoading?: boolean;
  className?: string;
}

export interface AccountSectionProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  contentClassName?: string;
}

export interface ProfileInformationProps {
  customer: CustomerProfile;
  onEdit?: () => void;
  onVerifyEmail?: () => void;
  className?: string;
}

export interface ProfileFormProps {
  customer: CustomerProfile;
  value: CustomerProfileFormData;
  errors?: CustomerProfileErrors;
  isSaving?: boolean;
  disabled?: boolean;
  onChange: (
    value: CustomerProfileFormData
  ) => void;
  onSubmit: (
    value: CustomerProfileFormData
  ) => void;
  onCancel?: () => void;
  className?: string;
}

export interface AccountSetting {
  id: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  type: "toggle" | "action" | "link" | "status";
  checked?: boolean;
  value?: string;
  actionLabel?: string;
  href?: string;
  disabled?: boolean;
  danger?: boolean;
  isLoading?: boolean;
  onChange?: (checked: boolean) => void;
  onAction?: () => void;
}

export interface AccountSettingRowProps {
  setting: AccountSetting;
  className?: string;
}

export interface AccountSettingsSectionProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  settings: AccountSetting[];
  className?: string;
}