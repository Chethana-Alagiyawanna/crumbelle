import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/* =========================================
   Dropdown Menu Types
========================================= */

export type DropdownMenuSize =
  | "sm"
  | "md"
  | "lg";

export type DropdownMenuAlign =
  | "start"
  | "center"
  | "end";

export type DropdownMenuSide =
  | "top"
  | "bottom"
  | "left"
  | "right";

export type DropdownMenuVariant =
  | "default"
  | "primary"
  | "danger"
  | "success"
  | "warning";

export type DropdownMenuItemType =
  | "action"
  | "link"
  | "separator"
  | "label"
  | "checkbox";

/* =========================================
   Dropdown Menu Item
========================================= */

export interface DropdownMenuItem {
  id: string;

  type?: DropdownMenuItemType;

  label?: string;

  description?: string;

  icon?: LucideIcon;

  shortcut?: string;

  badge?: string | number;

  variant?: DropdownMenuVariant;

  href?: string;

  target?: "_self" | "_blank";

  disabled?: boolean;

  hidden?: boolean;

  checked?: boolean;

  closeOnSelect?: boolean;

  onClick?: () => void;

  onCheckedChange?: (
    checked: boolean
  ) => void;

  className?: string;
}

/* =========================================
   Dropdown Menu Group
========================================= */

export interface DropdownMenuGroup {
  id: string;

  label?: string;

  items: DropdownMenuItem[];

  separator?: boolean;
}

/* =========================================
   Dropdown Menu Props
========================================= */

export interface DropdownMenuProps {
  items?: DropdownMenuItem[];

  groups?: DropdownMenuGroup[];

  trigger?: ReactNode;

  triggerLabel?: string;

  triggerIcon?: LucideIcon;

  open?: boolean;

  defaultOpen?: boolean;

  onOpenChange?: (
    open: boolean
  ) => void;

  align?: DropdownMenuAlign;

  side?: DropdownMenuSide;

  size?: DropdownMenuSize;

  width?: string | number;

  minWidth?: string | number;

  maxHeight?: string | number;

  offset?: number;

  disabled?: boolean;

  isLoading?: boolean;

  closeOnSelect?: boolean;

  closeOnOutsideClick?: boolean;

  closeOnEscape?: boolean;

  showChevron?: boolean;

  ariaLabel?: string;

  className?: string;

  triggerClassName?: string;

  contentClassName?: string;
}

/* =========================================
   Dropdown Menu Item Props
========================================= */

export interface DropdownMenuItemProps {
  item: DropdownMenuItem;

  size?: DropdownMenuSize;

  active?: boolean;

  onSelect?: (
    item: DropdownMenuItem
  ) => void;

  className?: string;
}

/* =========================================
   Action Menu Props
========================================= */

export interface ActionMenuProps
  extends Omit<
    DropdownMenuProps,
    "trigger" | "triggerIcon"
  > {
  orientation?:
    | "horizontal"
    | "vertical";

  buttonVariant?:
    | "ghost"
    | "outline"
    | "secondary";

  buttonSize?:
    | "sm"
    | "md"
    | "lg";

  tooltip?: string;
}