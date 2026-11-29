
import type { Metadata } from "next";

import {
  CakeSlice,
  ShoppingBag,
  Users,
  Wallet,
  CheckCircle2,
  LayoutDashboard,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
};

const statistics = [
  {
    label: "Total Revenue",
    value: "Rs. 245,000",
    icon: Wallet,
    color: "bg-success-light text-success",
  },
  {
    label: "Total Orders",
    value: "128",
    icon: ShoppingBag,
    color: "bg-blush text-burgundy",
  },
  {
    label: "Total Customers",
    value: "96",
    icon: Users,
    color: "bg-info-light text-info",
  },
  {
    label: "Available Cakes",
    value: "42",
    icon: CakeSlice,
    color: "bg-warning-light text-warning",
  },
];

const layoutFeatures = [
  "Shared admin sidebar",
  "Shared admin topbar",
  "Dynamic page title",
  "Admin navigation search",
  "Notification dropdown",
  "Administrator profile dropdown",
  "Logout confirmation dialog",
  "Responsive mobile navigation",
  "Global Crumbelle design system",
  "Shared admin footer",
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">

      {/* Welcome banner */}

      <section className="
        relative overflow-hidden
        rounded-brand-xl bg-burgundy
        p-6 text-white sm:p-8 lg:p-10
      ">

        <div className="
          absolute -right-10 -top-10
          h-56 w-56 rounded-full
          border-[30px] border-white/5
        " />

        <div className="
          absolute -bottom-20 right-24
          h-48 w-48 rounded-full
          border-[25px] border-gold/10
        " />

        <div className="relative z-10">

          <p className="
            mb-3 text-xs font-medium
            uppercase tracking-[0.2em]
            text-gold
          ">
            Crumbelle Admin Portal
          </p>

          <h2 className="
            font-serif text-3xl
            font-semibold text-white
            sm:text-4xl
          ">
            Welcome back, Administrator!
          </h2>

          <p className="
            mt-3 max-w-xl text-sm
            leading-relaxed text-white/80
          ">
            Manage your cake boutique,
            monitor store performance,
            and create exceptional experiences
            for your customers.
          </p>

          <div className="
            mt-5 inline-flex items-center
            gap-2 rounded-full bg-white/10
            px-4 py-2 text-xs text-gold
          ">
            <LayoutDashboard size={15} />

            Admin Layout Preview
          </div>

        </div>

        <CakeSlice
          size={140}
          strokeWidth={0.7}
          aria-hidden="true"
          className="
            absolute bottom-5 right-10
            hidden text-gold/25 xl:block
          "
        />

      </section>

      {/* Temporary statistics */}

      <div className="
        grid grid-cols-1 gap-4
        sm:grid-cols-2 xl:grid-cols-4
      ">

        {statistics.map((statistic) => {
          const Icon = statistic.icon;

          return (
            <div
              key={statistic.label}
              className="
                rounded-brand-lg border
                border-border bg-white
                p-5 shadow-brand-sm
              "
            >

              <div className="
                flex items-center
                justify-between
              ">

                <div className={`
                  flex h-11 w-11
                  items-center justify-center
                  rounded-brand-md
                  ${statistic.color}
                `}>
                  <Icon
                    size={22}
                    strokeWidth={1.7}
                  />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-text-muted"
                />

              </div>

              <p className="
                mt-5 text-xs font-medium
                text-text-muted
              ">
                {statistic.label}
              </p>

              <p className="
                mt-1 text-2xl font-semibold
                text-burgundy
              ">
                {statistic.value}
              </p>

              <p className="
                mt-2 text-[11px]
                text-text-muted
              ">
                Demonstration data
              </p>

            </div>
          );
        })}

      </div>

      {/* Layout preview information */}

      <div className="
        grid grid-cols-1 gap-6
        xl:grid-cols-2
      ">

        <section className="
          rounded-brand-lg border
          border-border bg-white
          p-6 shadow-brand-sm
        ">

          <h2 className="
            font-serif text-xl
            font-semibold text-burgundy
          ">
            Shared Layout Features
          </h2>

          <p className="
            mt-2 text-sm text-text-muted
          ">
            Components included in the
            Crumbelle admin layout.
          </p>

          <div className="mt-5 space-y-3">

            {layoutFeatures.map((feature) => (
              <div
                key={feature}
                className="
                  flex items-center gap-3
                  rounded-brand-md
                  bg-ivory px-3 py-3
                "
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0 text-success"
                />

                <span className="
                  text-sm text-text-primary
                ">
                  {feature}
                </span>

              </div>
            ))}

          </div>

        </section>

        <section className="
          rounded-brand-lg border
          border-border bg-white
          p-6 shadow-brand-sm
        ">

          <div className="
            flex min-h-80 flex-col
            items-center justify-center
            text-center
          ">

            <div className="
              mb-5 flex h-24 w-24
              items-center justify-center
              rounded-full bg-blush
            ">
              <CakeSlice
                size={48}
                strokeWidth={1.3}
                className="text-burgundy"
              />
            </div>

            <h2 className="
              font-serif text-3xl
              font-semibold text-burgundy
            ">
              Crumbelle
            </h2>

            <p className="
              mt-1 text-xs uppercase
              tracking-[0.2em] text-gold-dark
            ">
              The Cake Boutique
            </p>

            <p className="
              mt-4 font-serif italic
              text-text-secondary
            ">
              Every slice, a little luxury.
            </p>

            <div className="
              my-5 h-px w-20 bg-gold
            " />

            <p className="
              max-w-xs text-sm
              leading-relaxed text-text-muted
            ">
              This temporary dashboard is used
              to test the shared admin layout.
              The official dashboard will be
              implemented during admin frontend
              development.
            </p>

          </div>

        </section>

      </div>

    </div>
  );
}


