import type { HTMLAttributes } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { TableSkeleton } from "@/components/ui/table-skeleton";
import { cn } from "@/lib/utils";

export interface DashboardSkeletonProps
  extends HTMLAttributes<HTMLDivElement> {
  showWelcomeBanner?: boolean;
  showStatistics?: boolean;
  showCharts?: boolean;
  showPopularCakes?: boolean;
  showRecentOrders?: boolean;
}

function StatisticCardSkeleton() {
  return (
    <div className="rounded-brand-lg border border-border bg-white p-5 shadow-brand-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-3">
          <Skeleton
            variant="text"
            className="h-3.5 w-24"
          />

          <Skeleton
            variant="text"
            className="h-8 w-32"
          />
        </div>

        <Skeleton
          className="h-12 w-12 rounded-brand-md"
        />
      </div>

      <div className="mt-5 flex items-center gap-2">
        <Skeleton
          variant="text"
          className="h-3 w-12"
        />

        <Skeleton
          variant="text"
          className="h-3 w-24"
        />
      </div>
    </div>
  );
}

function RevenueChartSkeleton() {
  const barHeights = [
    35, 55, 42, 72, 60, 85,
    65, 92, 75, 58, 88, 100,
  ];

  return (
    <div className="min-w-0 rounded-brand-lg border border-border bg-white p-5 shadow-brand-sm sm:p-6">

      {/* Chart header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-3">
          <Skeleton
            variant="text"
            className="h-5 w-40"
          />

          <Skeleton
            variant="text"
            className="h-3 w-48"
          />
        </div>

        <Skeleton
          className="h-9 w-28 rounded-brand-md"
        />
      </div>

      {/* Revenue summary */}
      <div className="mt-6 space-y-2">
        <Skeleton
          variant="text"
          className="h-8 w-40"
        />

        <Skeleton
          variant="text"
          className="h-3 w-28"
        />
      </div>

      {/* Chart area */}
      <div className="mt-8 flex h-56 gap-3">

        {/* Vertical axis */}
        <div className="flex flex-col justify-between py-2">
          {Array.from({ length: 5 }).map(
            (_, index) => (
              <Skeleton
                key={index}
                variant="text"
                className="h-2.5 w-8"
              />
            )
          )}
        </div>

        {/* Chart bars */}
        <div className="flex min-w-0 flex-1 items-end gap-1 border-b border-l border-border px-2 sm:gap-3">
          {barHeights.map((height, index) => (
            <Skeleton
              key={index}
              variant="rectangle"
              height={`${height}%`}
              className="min-w-0 flex-1 rounded-t-md"
            />
          ))}
        </div>
      </div>

      {/* Horizontal axis */}
      <div className="ml-11 mt-3 flex justify-between gap-2">
        {Array.from({ length: 6 }).map(
          (_, index) => (
            <Skeleton
              key={index}
              variant="text"
              className="h-2.5 w-6"
            />
          )
        )}
      </div>
    </div>
  );
}

function OrderChartSkeleton() {
  return (
    <div className="min-w-0 rounded-brand-lg border border-border bg-white p-5 shadow-brand-sm sm:p-6">

      <Skeleton
        variant="text"
        className="h-5 w-36"
      />

      <Skeleton
        variant="text"
        className="mt-3 h-3 w-44"
      />

      {/* Doughnut chart */}
      <div className="flex justify-center py-8">
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
          <Skeleton
            variant="circle"
            className="absolute inset-0 h-full w-full"
          />

          <div className="relative flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-full bg-white sm:h-32 sm:w-32">
            <Skeleton
              variant="text"
              className="h-7 w-16"
            />

            <Skeleton
              variant="text"
              className="h-3 w-20"
            />
          </div>
        </div>
      </div>

      {/* Chart legend */}
      <div className="space-y-4">
        {Array.from({ length: 4 }).map(
          (_, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <Skeleton
                variant="circle"
                className="h-3 w-3"
              />

              <Skeleton
                variant="text"
                className="h-3 w-24"
              />

              <div className="flex-1" />

              <Skeleton
                variant="text"
                className="h-3 w-10"
              />
            </div>
          )
        )}
      </div>
    </div>
  );
}

function PopularCakesSkeleton() {
  return (
    <div className="rounded-brand-lg border border-border bg-white p-5 shadow-brand-sm sm:p-6">

      <div className="flex items-center justify-between gap-3">
        <Skeleton
          variant="text"
          className="h-5 w-36"
        />

        <Skeleton
          variant="text"
          className="h-3 w-16"
        />
      </div>

      <div className="mt-6 divide-y divide-border-light">
        {Array.from({ length: 5 }).map(
          (_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
            >
              {/* Cake thumbnail */}
              <Skeleton
                className="h-14 w-14 rounded-brand-md"
              />

              {/* Cake details */}
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton
                  variant="text"
                  className="h-4 w-4/5 max-w-36"
                />

                <Skeleton
                  variant="text"
                  className="h-3 w-20"
                />
              </div>

              {/* Sales information */}
              <div className="space-y-2">
                <Skeleton
                  variant="text"
                  className="h-4 w-16"
                />

                <Skeleton
                  variant="text"
                  className="ml-auto h-3 w-12"
                />
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export function DashboardSkeleton({
  showWelcomeBanner = true,
  showStatistics = true,
  showCharts = true,
  showPopularCakes = true,
  showRecentOrders = true,
  className,
  ...props
}: DashboardSkeletonProps) {
  return (
    <div
      {...props}
      role="status"
      className={cn(
        "min-w-0 space-y-6",
        className
      )}
    >
      <span className="sr-only">
        Loading dashboard. Please wait.
      </span>

      <div
        aria-hidden="true"
        className="min-w-0 space-y-6"
      >

        {/* Welcome banner */}
        {showWelcomeBanner && (
          <div className="relative overflow-hidden rounded-brand-xl bg-burgundy p-6 sm:p-8">
            <div className="relative z-10 space-y-4">
              <Skeleton
                variant="text"
                className="h-8 w-3/4 max-w-80 bg-white/20"
              />

              <Skeleton
                variant="text"
                className="h-4 w-full max-w-96 bg-white/15"
              />

              <Skeleton
                variant="text"
                className="h-4 w-2/3 max-w-64 bg-white/15"
              />

              <Skeleton
                className="mt-5 h-10 w-36 rounded-brand-md bg-white/20"
              />
            </div>

            <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />

            <div className="absolute -bottom-24 right-16 h-64 w-64 rounded-full border border-white/10" />
          </div>
        )}

        {/* Statistics cards */}
        {showStatistics && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map(
              (_, index) => (
                <StatisticCardSkeleton
                  key={index}
                />
              )
            )}
          </div>
        )}

        {/* Revenue and order charts */}
        {showCharts && (
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="min-w-0 xl:col-span-2">
              <RevenueChartSkeleton />
            </div>

            <OrderChartSkeleton />
          </div>
        )}

        {/* Recent orders and popular cakes */}
        {(showRecentOrders || showPopularCakes) && (
          <div
            className={cn(
              "grid grid-cols-1 gap-6",

              showRecentOrders &&
                showPopularCakes &&
                "xl:grid-cols-3"
            )}
          >
            {showRecentOrders && (
              <div
                className={cn(
                  "min-w-0 space-y-4",

                  showPopularCakes &&
                    "xl:col-span-2"
                )}
              >
                <Skeleton
                  variant="text"
                  className="h-6 w-40"
                />

                <TableSkeleton
                  rows={5}
                  columns={4}
                  showToolbar={false}
                  showPagination={false}
                  showCheckbox={false}
                  showActions={false}
                />
              </div>
            )}

            {showPopularCakes && (
              <PopularCakesSkeleton />
            )}
          </div>
        )}

      </div>
    </div>
  );
}