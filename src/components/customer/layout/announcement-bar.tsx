
import Link from "next/link";
import { CakeSlice, ArrowRight } from "lucide-react";

interface AnnouncementBarProps {
  message?: string;
  href?: string;
  isVisible?: boolean;
}

export function AnnouncementBar({
  message = "Handcrafted cakes for every special occasion",
  href = "/shop",
  isVisible = true,
}: AnnouncementBarProps) {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="w-full bg-burgundy text-white">
      <div className="brand-container">
        <Link
          href={href}
          className="
            group
            flex
            min-h-9
            items-center
            justify-center
            gap-2
            py-2
            text-center
            text-xs
            font-medium
            tracking-wide
            sm:text-sm
          "
        >
          <CakeSlice
            size={15}
            className="shrink-0 text-gold"
            aria-hidden="true"
          />

          <span>{message}</span>

          <ArrowRight
            size={14}
            className="
              shrink-0
              text-gold
              transition-transform
              duration-200
              group-hover:translate-x-1
            "
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}
