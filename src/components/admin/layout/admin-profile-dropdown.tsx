
"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  UserRound,
  Settings,
  ShieldCheck,
  ExternalLink,
  LogOut,
  ChevronDown,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface AdminProfileDropdownProps {
  adminName?: string;
  adminRole?: string;
  adminEmail?: string;
}

const profileLinks = [
  {
    label: "My Profile",
    href: "/admin/settings?tab=profile",
    icon: UserRound,
  },
  {
    label: "Account Settings",
    href: "/admin/settings?tab=account",
    icon: Settings,
  },
  {
    label: "Security Settings",
    href: "/admin/settings?tab=security",
    icon: ShieldCheck,
  },
  {
    label: "View Store",
    href: "/",
    icon: ExternalLink,
    external: true,
  },
];

export function AdminProfileDropdown({
  adminName = "Administrator",
  adminRole = "Admin",
  adminEmail,
}: AdminProfileDropdownProps) {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef =
    useRef<HTMLDivElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  // Close dropdown when clicking outside.

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(
      event: PointerEvent
    ) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isOpen]);

  // Open logout confirmation.

  function openLogoutDialog() {
    setIsOpen(false);
    dialogRef.current?.showModal();
  }

  // Close logout confirmation.

  function closeLogoutDialog() {
    dialogRef.current?.close();
  }

  // Temporary logout navigation.
  // Replace with secure session termination
  // during authentication development.

  function handleLogout() {
    closeLogoutDialog();
    router.replace("/admin/login");
  }

  return (
    <div ref={dropdownRef}>

      {/* Profile trigger */}

      <button
        ref={triggerRef}
        type="button"
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        aria-label="Administrator profile"
        aria-expanded={isOpen}
        aria-controls="admin-profile-panel"
        className={cn(
          "flex items-center gap-2",
          "rounded-brand-md p-1",
          "transition-colors hover:bg-ivory",
          isOpen && "bg-ivory"
        )}
      >

        {/* Administrator avatar */}

        <div className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-full bg-blush
          text-burgundy
        ">
          <UserRound
            size={21}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        {/* Administrator information */}

        <div className="hidden text-left md:block">

          <p className="
            max-w-32 truncate text-sm
            font-semibold text-text-primary
          ">
            {adminName}
          </p>

          <p className="text-xs text-text-muted">
            {adminRole}
          </p>

        </div>

        <ChevronDown
          size={15}
          aria-hidden="true"
          className={cn(
            "hidden text-text-muted md:block",
            "transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />

      </button>

      {/* Profile dropdown */}

      {isOpen && (
        <section
          id="admin-profile-panel"
          aria-label="Administrator account options"
          className="
            absolute right-3 top-full z-50
            mt-2 w-[calc(100%-1.5rem)]
            max-w-[300px] overflow-hidden
            rounded-brand-lg border border-border
            bg-white shadow-brand-lg
            sm:right-6
          "
        >

          {/* Profile information */}

          <div className="
            flex items-center gap-3
            border-b border-border
            bg-ivory p-4
          ">

            <div className="
              flex h-12 w-12 shrink-0
              items-center justify-center
              rounded-full bg-blush
              text-burgundy
            ">
              <UserRound
                size={25}
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 flex-1">

              <p className="
                truncate text-sm
                font-semibold text-burgundy
              ">
                {adminName}
              </p>

              <p className="
                mt-0.5 truncate text-xs
                text-text-muted
              ">
                {adminEmail ||
                  "Crumbelle Admin Portal"}
              </p>

              <span className="
                mt-2 inline-flex rounded-full
                bg-gold-light px-2.5 py-0.5
                text-[10px] font-semibold
                text-burgundy
              ">
                {adminRole}
              </span>

            </div>

          </div>

          {/* Profile navigation links */}

          <nav
            aria-label="Administrator account"
            className="space-y-1 p-2"
          >

            {profileLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={
                    item.external
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  onClick={() => setIsOpen(false)}
                  className="
                    flex items-center gap-3
                    rounded-brand-md px-3 py-3
                    text-sm text-text-primary
                    transition-colors
                    hover:bg-blush
                    hover:text-burgundy
                  "
                >
                  <Icon
                    size={18}
                    strokeWidth={1.7}
                    className="text-burgundy"
                    aria-hidden="true"
                  />

                  <span>{item.label}</span>
                </Link>
              );
            })}

          </nav>

          {/* Logout button */}

          <div className="border-t border-border p-2">

            <button
              type="button"
              onClick={openLogoutDialog}
              className="
                flex w-full items-center gap-3
                rounded-brand-md px-3 py-3
                text-left text-sm font-medium
                text-danger transition-colors
                hover:bg-danger-light
              "
            >
              <LogOut
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
              />

              Logout
            </button>

          </div>

        </section>
      )}

      {/* Logout confirmation dialog */}

      <dialog
        ref={dialogRef}
        aria-labelledby="logout-dialog-title"
        aria-describedby="logout-dialog-description"
        onClose={() => triggerRef.current?.focus()}
        className="
          fixed inset-0 m-auto
          w-[calc(100%-2rem)] max-w-sm
          rounded-brand-xl border border-border
          bg-white p-6 shadow-brand-lg
          backdrop:bg-black/40
        "
      >

        <div className="flex flex-col items-center">

          <div className="
            mb-4 flex h-14 w-14
            items-center justify-center
            rounded-full bg-danger-light
            text-danger
          ">
            <LogOut
              size={27}
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </div>

          <h2
            id="logout-dialog-title"
            className="
              font-serif text-2xl
              font-semibold text-burgundy
            "
          >
            Confirm Logout
          </h2>

          <p
            id="logout-dialog-description"
            className="
              mt-3 text-center text-sm
              leading-relaxed text-text-secondary
            "
          >
            Are you sure you want to log out
            of the Crumbelle Admin Portal?
          </p>

          <div className="mt-6 flex w-full gap-3">

            <button
              autoFocus
              type="button"
              onClick={closeLogoutDialog}
              className="
                flex-1 rounded-brand-md
                border border-border px-4 py-3
                text-sm font-medium
                text-text-primary
                transition-colors hover:bg-ivory
              "
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="
                flex-1 rounded-brand-md
                bg-danger px-4 py-3
                text-sm font-medium text-white
                transition-colors hover:opacity-90
              "
            >
              Logout
            </button>

          </div>

        </div>

      </dialog>

    </div>
  );
}
