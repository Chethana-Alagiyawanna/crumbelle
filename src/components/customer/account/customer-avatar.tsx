"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import {
  getAccountInitials,
} from "./account-utils";

import type {
  CustomerAvatarProps,
  CustomerAvatarSize,
} from "./types";

const sizeClasses: Record<
  CustomerAvatarSize,
  string
> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
  xl: "h-20 w-20 text-2xl",
  "2xl": "h-28 w-28 text-3xl",
};

export function CustomerAvatar({
  name,
  imageUrl,
  size = "md",
  className,
}: CustomerAvatarProps) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const showImage =
    Boolean(imageUrl) &&
    failedImage !== imageUrl;

  return (
    <div
      role="img"
      aria-label={`${name} profile avatar`}
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full",
        "bg-blush font-semibold text-burgundy",
        sizeClasses[size],
        className
      )}
    >
      {showImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={imageUrl}
          alt=""
          onError={() =>
            setFailedImage(imageUrl ?? null)
          }
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden="true">
          {getAccountInitials(name)}
        </span>
      )}
    </div>
  );
}