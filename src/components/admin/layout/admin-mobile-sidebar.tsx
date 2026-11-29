
"use client";

import { useEffect, useRef } from "react";

import { AdminSidebar } from "./admin-sidebar";

interface AdminMobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminMobileSidebar({
  isOpen,
  onClose,
}: AdminMobileSidebarProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  // Synchronize the dialog with the sidebar state.

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Prevent background scrolling while open.

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  // Close automatically when switching
  // to the desktop layout.

  useEffect(() => {
    if (!isOpen) return;

    const desktopMediaQuery =
      window.matchMedia("(min-width: 1024px)");

    function handleResize() {
      if (desktopMediaQuery.matches) {
        onClose();
      }
    }

    handleResize();

    desktopMediaQuery.addEventListener(
      "change",
      handleResize
    );

    return () => {
      desktopMediaQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, [isOpen, onClose]);

  return (
    <dialog
      ref={dialogRef}
      id="admin-mobile-sidebar"
      aria-label="Admin mobile navigation"

      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}

      onClose={onClose}

      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}

      className="
        fixed inset-y-0 left-0 right-auto
        m-0 h-dvh max-h-dvh
        w-[min(300px,85vw)]
        max-w-none overflow-hidden
        border-0 bg-burgundy p-0
        shadow-brand-lg
        backdrop:bg-black/45
        lg:hidden
      "
    >

      {/* Mobile navigation drawer */}

      <div className="
        h-full w-full
        animate-admin-drawer-in
      ">

        <AdminSidebar
          className="h-full w-full"
          onNavigate={onClose}
          onClose={onClose}
        />

      </div>

    </dialog>
  );
}
