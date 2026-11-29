
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  Bell,
  BellOff,
  ShoppingBag,
  Cake,
  Package,
  Star,
  CreditCard,
  MessageSquare,
  CheckCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

type NotificationType =
  | "order"
  | "custom-cake"
  | "inventory"
  | "review"
  | "payment"
  | "message";

interface AdminNotification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  href: string;
  isRead: boolean;
}

const notificationStyles: Record<
  NotificationType,
  {
    icon: LucideIcon;
    className: string;
  }
> = {
  order: {
    icon: ShoppingBag,
    className: "bg-success-light text-success",
  },
  "custom-cake": {
    icon: Cake,
    className: "bg-blush text-burgundy",
  },
  inventory: {
    icon: Package,
    className: "bg-warning-light text-warning",
  },
  review: {
    icon: Star,
    className: "bg-surface-muted text-gold-dark",
  },
  payment: {
    icon: CreditCard,
    className: "bg-success-light text-success",
  },
  message: {
    icon: MessageSquare,
    className: "bg-info-light text-info",
  },
};

// Temporary demonstration notifications.
// Replace with database records during backend integration.

const demoNotifications: AdminNotification[] = [
  {
    id: "1",
    type: "order",
    title: "New order received",
    description:
      "A customer has placed order #CRB-1001.",
    time: "5 minutes ago",
    href: "/admin/orders",
    isRead: false,
  },
  {
    id: "2",
    type: "custom-cake",
    title: "New custom cake request",
    description:
      "A new custom cake request requires review.",
    time: "20 minutes ago",
    href: "/admin/custom-requests",
    isRead: false,
  },
  {
    id: "3",
    type: "inventory",
    title: "Low stock alert",
    description:
      "Vanilla extract is below its stock threshold.",
    time: "1 hour ago",
    href: "/admin/inventory",
    isRead: false,
  },
  {
    id: "4",
    type: "review",
    title: "New customer review",
    description:
      "A customer submitted a new cake review.",
    time: "2 hours ago",
    href: "/admin/reviews",
    isRead: true,
  },
];

export function AdminNotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const [notifications, setNotifications] =
    useState<AdminNotification[]>(demoNotifications);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  // Close when clicking outside the dropdown.

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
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

  // Mark one notification as read.

  function markAsRead(id: string) {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  }

  // Mark every notification as read.

  function markAllAsRead() {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );
  }

  return (
    <div ref={dropdownRef}>

      {/* Notification bell */}

      <button
        ref={triggerRef}
        type="button"
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={isOpen}
        aria-controls="admin-notification-panel"
        className={cn(
          "relative flex h-10 w-10",
          "items-center justify-center",
          "rounded-full text-burgundy",
          "transition-colors duration-200",
          "hover:bg-blush",
          isOpen && "bg-blush"
        )}
      >
        <Bell
          size={22}
          strokeWidth={1.7}
          aria-hidden="true"
        />

        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="
              absolute right-0 top-0
              flex h-4 min-w-4
              items-center justify-center
              rounded-full bg-burgundy
              px-1 text-[9px]
              font-semibold text-white
            "
          >
            {unreadCount > 99
              ? "99+"
              : unreadCount}
          </span>
        )}
      </button>

      {/* Notification panel */}

      {isOpen && (
        <section
          id="admin-notification-panel"
          aria-label="Recent notifications"
          className="
            absolute right-3 top-full z-50
            mt-2 w-[calc(100%-1.5rem)]
            max-w-[390px] overflow-hidden
            rounded-brand-lg border border-border
            bg-white shadow-brand-lg
            sm:right-6
          "
        >

          {/* Dropdown header */}

          <div className="
            flex items-start justify-between
            gap-3 border-b border-border p-4
          ">

            <div>
              <h2 className="
                font-serif text-xl
                font-semibold text-burgundy
              ">
                Notifications
              </h2>

              <p
                aria-live="polite"
                className="mt-1 text-xs text-text-muted"
              >
                {unreadCount > 0
                  ? `You have ${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}`
                  : "You're all caught up"}
              </p>
            </div>

            <button
              type="button"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="
                flex shrink-0 items-center gap-1.5
                rounded-brand-sm py-1
                text-xs font-medium text-burgundy
                hover:text-burgundy-light
                disabled:opacity-40
              "
            >
              <CheckCheck size={16} />

              <span>Mark all as read</span>
            </button>

          </div>

          {/* Notification list */}

          <div className="
            max-h-[min(400px,60dvh)]
            overflow-y-auto overscroll-contain
          ">

            {notifications.length === 0 ? (

              /* Empty notification state */

              <div className="
                flex flex-col items-center
                justify-center px-5 py-12
                text-center
              ">
                <div className="
                  mb-4 flex h-14 w-14
                  items-center justify-center
                  rounded-full bg-blush
                  text-burgundy
                ">
                  <BellOff size={26} />
                </div>

                <p className="
                  font-medium text-text-primary
                ">
                  No notifications
                </p>

                <p className="
                  mt-1 text-xs text-text-muted
                ">
                  New notifications will appear here.
                </p>
              </div>

            ) : (

              notifications.map((notification) => {
                const style =
                  notificationStyles[notification.type];

                const Icon = style.icon;

                return (
                  <div
                    key={notification.id}
                    className={cn(
                      "flex items-start gap-2",
                      "border-b border-border-light",
                      "px-4 py-4 transition-colors",
                      "hover:bg-surface-muted",
                      !notification.isRead && "bg-ivory"
                    )}
                  >

                    <Link
                      href={notification.href}
                      onClick={() => {
                        markAsRead(notification.id);
                        setIsOpen(false);
                      }}
                      className="
                        flex min-w-0 flex-1
                        items-start gap-3
                      "
                    >

                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0",
                          "items-center justify-center",
                          "rounded-full",
                          style.className
                        )}
                      >
                        <Icon
                          size={19}
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">

                        <p className={cn(
                          "text-sm text-text-primary",
                          notification.isRead
                            ? "font-medium"
                            : "font-semibold"
                        )}>
                          {notification.title}
                        </p>

                        <p className="
                          mt-1 text-xs leading-relaxed
                          text-text-secondary
                        ">
                          {notification.description}
                        </p>

                        <p className="
                          mt-2 text-[11px]
                          text-text-muted
                        ">
                          {notification.time}
                        </p>

                      </div>

                    </Link>

                    {/* Individual mark-as-read button */}

                    {!notification.isRead && (
                      <button
                        type="button"
                        onClick={() =>
                          markAsRead(notification.id)
                        }
                        aria-label={`Mark ${notification.title} as read`}
                        title="Mark as read"
                        className="
                          flex h-8 w-8 shrink-0
                          items-center justify-center
                          rounded-full hover:bg-blush
                        "
                      >
                        <span className="
                          h-2 w-2 rounded-full
                          bg-burgundy
                        " />
                      </button>
                    )}

                  </div>
                );
              })

            )}

          </div>

          {/* Dropdown footer */}

          <Link
            href="/admin/notifications"
            onClick={() => setIsOpen(false)}
            className="
              flex items-center justify-center
              gap-2 px-4 py-4
              text-sm font-medium text-burgundy
              transition-colors hover:bg-blush
            "
          >
            View All Notifications

            <ArrowRight
              size={16}
              aria-hidden="true"
            />
          </Link>

        </section>
      )}

    </div>
  );
}
