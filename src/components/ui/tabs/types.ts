import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/* =========================================
   Tab Types
========================================= */

export type TabSize = "sm" | "md" | "lg";

export type TabVariant =
  | "underline"
  | "pills"
  | "boxed"
  | "minimal";

export type TabOrientation =
  | "horizontal"
  | "vertical";

export type TabAlignment =
  | "start"
  | "center"
  | "end"
  | "stretch";

export type TabActivationMode =
  | "automatic"
  | "manual";

/* =========================================
   Tab Item
========================================= */

export interface TabItem {
  id: string;

  label: string;

  icon?: LucideIcon;

  badge?: string | number;

  description?: string;

  content?: ReactNode;

  disabled?: boolean;

  hidden?: boolean;

  className?: string;
}

/* =========================================
   Tabs Component Props
========================================= */

export interface TabsProps {
  items: TabItem[];

  value?: string;

  defaultValue?: string;

  onChange?: (value: string) => void;

  orientation?: TabOrientation;

  variant?: TabVariant;

  size?: TabSize;

  align?: TabAlignment;

  activationMode?: TabActivationMode;

  fullWidth?: boolean;

  scrollable?: boolean;

  showIcons?: boolean;

  showBadges?: boolean;

  showDescriptions?: boolean;

  keepMounted?: boolean;

  disabled?: boolean;

  ariaLabel?: string;

  className?: string;

  listClassName?: string;

  triggerClassName?: string;

  panelClassName?: string;
}

/* =========================================
   Tab Panel Props
========================================= */

export interface TabPanelProps {
    id: string;
  
    active: boolean;
  
    labelledBy: string;
  
    children?: ReactNode;
  
    keepMounted?: boolean;
  
    disabled?: boolean;
  
    className?: string;
  }

/* =========================================
   Horizontal Tabs Props
========================================= */

export type HorizontalTabsProps = Omit<
  TabsProps,
  "orientation"
>;

/* =========================================
   Vertical Tabs Props
========================================= */

export interface VerticalTabsProps
  extends Omit<TabsProps, "orientation"> {
  sidebarWidth?: string | number;

  responsive?: boolean;
}