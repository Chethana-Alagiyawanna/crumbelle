
import {
    LayoutDashboard,
    CakeSlice,
    Layers,
    ShoppingBag,
    Cake,
    Users,
    Warehouse,
    CalendarDays,
    BookOpen,
    Truck,
    CreditCard,
    TicketPercent,
    Star,
    MessagesSquare,
    ChartNoAxesCombined,
    Globe,
    ShieldCheck,
    Settings,
    type LucideIcon,
  } from "lucide-react";
  
  export interface AdminNavigationItem {
    label: string;
    href: string;
    icon: LucideIcon;
    exact?: boolean;
    badge?: number;
  }
  
  export interface AdminNavigationGroup {
    title: string;
    items: AdminNavigationItem[];
  }
  
  export const adminNavigation: AdminNavigationGroup[] = [
    {
      title: "Overview",
      items: [
        {
          label: "Dashboard",
          href: "/admin/dashboard",
          icon: LayoutDashboard,
          exact: true,
        },
      ],
    },
  
    {
      title: "Store Management",
      items: [
        {
          label: "Cakes",
          href: "/admin/cakes",
          icon: CakeSlice,
        },
        {
          label: "Categories",
          href: "/admin/categories",
          icon: Layers,
        },
        {
          label: "Orders",
          href: "/admin/orders",
          icon: ShoppingBag,
        },
        {
          label: "Custom Cake Requests",
          href: "/admin/custom-requests",
          icon: Cake,
        },
        {
          label: "Customers",
          href: "/admin/customers",
          icon: Users,
        },
      ],
    },
  
    {
      title: "Operations",
      items: [
        {
          label: "Inventory",
          href: "/admin/inventory",
          icon: Warehouse,
        },
        {
          label: "Production Calendar",
          href: "/admin/production",
          icon: CalendarDays,
        },
        {
          label: "Recipes & Costing",
          href: "/admin/recipes",
          icon: BookOpen,
        },
        {
          label: "Delivery",
          href: "/admin/delivery",
          icon: Truck,
        },
        {
          label: "Payments",
          href: "/admin/payments",
          icon: CreditCard,
        },
      ],
    },
  
    {
      title: "Marketing & Support",
      items: [
        {
          label: "Discounts & Coupons",
          href: "/admin/coupons",
          icon: TicketPercent,
        },
        {
          label: "Reviews & Ratings",
          href: "/admin/reviews",
          icon: Star,
        },
        {
          label: "Customer Messages",
          href: "/admin/messages",
          icon: MessagesSquare,
        },
      ],
    },
  
    {
      title: "Administration",
      items: [
        {
          label: "Sales Reports",
          href: "/admin/reports",
          icon: ChartNoAxesCombined,
        },
        {
          label: "Website Content",
          href: "/admin/content",
          icon: Globe,
        },
        {
          label: "Staff & Roles",
          href: "/admin/staff",
          icon: ShieldCheck,
        },
        {
          label: "Settings",
          href: "/admin/settings",
          icon: Settings,
        },
      ],
    },
  ];
  
  export function isAdminRouteActive(
    pathname: string,
    item: AdminNavigationItem
  ): boolean {
    if (item.exact) {
      return pathname === item.href;
    }
  
    return (
      pathname === item.href ||
      pathname.startsWith(`${item.href}/`)
    );
  }
  
  export function getAdminPageTitle(
    pathname: string
  ): string {
    if (pathname === "/admin/notifications") {
      return "Notifications";
    }
  
    for (const group of adminNavigation) {
      for (const item of group.items) {
        if (isAdminRouteActive(pathname, item)) {
          return item.label;
        }
      }
    }
  
    return "Admin Portal";
  }
  