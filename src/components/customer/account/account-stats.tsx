import {
    ShoppingBag,
    Package,
    Heart,
    MapPin,
  } from "lucide-react";
  
  import { cn } from "@/lib/utils";
  
  import {
    Skeleton,
  } from "@/components/ui/skeleton";
  
  import {
    AccountStatCard,
  } from "./account-stat-card";
  
  import type {
    AccountStatsProps,
    AccountStatistic,
  } from "./types";
  
  export function AccountStats({
    totalOrders,
    activeOrders,
    wishlistCount,
    savedAddresses,
    isLoading = false,
    className,
  }: AccountStatsProps) {
    const statistics: AccountStatistic[] = [
      {
        id: "total-orders",
        label: "Total Orders",
        value: totalOrders,
        icon: ShoppingBag,
        href: "/account/orders",
      },
      {
        id: "active-orders",
        label: "Active Orders",
        value: activeOrders,
        icon: Package,
        href: "/account/orders?status=active",
      },
      {
        id: "wishlist",
        label: "Wishlist",
        value: wishlistCount,
        icon: Heart,
        href: "/wishlist",
      },
      {
        id: "addresses",
        label: "Saved Addresses",
        value: savedAddresses,
        icon: MapPin,
        href: "/account/addresses",
      },
    ];
  
    return (
      <section
        aria-label="Account statistics"
        aria-busy={isLoading}
        className={cn(
          "grid grid-cols-2 gap-3 xl:grid-cols-4 xl:gap-4",
          className
        )}
      >
        {isLoading
          ? Array.from(
              { length: 4 },
              (_, index) => (
                <div
                  key={index}
                  className="space-y-3 rounded-brand-lg border border-border bg-white p-4"
                >
                  <Skeleton
                    variant="rounded"
                    className="h-11 w-11"
                  />
  
                  <Skeleton
                    variant="text"
                    className="h-8 w-16"
                  />
  
                  <Skeleton
                    variant="text"
                    className="h-4 w-24"
                  />
                </div>
              )
            )
          : statistics.map((statistic) => (
              <AccountStatCard
                key={statistic.id}
                statistic={statistic}
              />
            ))}
      </section>
    );
  }