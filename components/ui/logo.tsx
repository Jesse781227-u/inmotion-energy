"use client";

import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

/** The mark: a pale panel and an orange-to-crimson fold. The pale panel takes the text colour, so it reads on light and dark grounds. */
export function LogoMark({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const band = `logo-band-${uid}`;
  const fold = `logo-fold-${uid}`;

  return (
    <svg viewBox="95 90 1065 1000" fill="none" aria-hidden="true" className={cn("h-9 w-9", className)}>
      <defs>
        <linearGradient id={band} x1="640" y1="600" x2="870" y2="830" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF7A00" />
          <stop offset="0.55" stopColor="#FF2A1F" />
          <stop offset="1" stopColor="#FF0A3C" />
        </linearGradient>
        <linearGradient id={fold} x1="930" y1="760" x2="1150" y2="1060" gradientUnits="userSpaceOnUse">
          <stop stopColor="#86003F" />
          <stop offset="0.6" stopColor="#D0062F" />
          <stop offset="1" stopColor="#FF3A0A" />
        </linearGradient>
      </defs>
      <path d="M107 550 635 100 888 333 107 1012Z" fill="currentColor" />
      <path d="M355 845 915 355 1148 577 590 1082Z" fill={`url(#${band})`} />
      <path d="M890 818 1148 577 1148 1082Z" fill={`url(#${fold})`} />
    </svg>
  );
}

export function Logo({
  className,
  compact = false,
  onClick,
}: {
  className?: string;
  compact?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Inmotion Energy Limited — home"
      className={cn(
        "group inline-flex items-center gap-3 text-bone transition-opacity hover:opacity-90",
        className,
      )}
    >
      <LogoMark className="h-8 w-8 shrink-0 transition-transform duration-500 ease-expo group-hover:translate-x-0.5" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.035rem] font-bold uppercase leading-none tracking-[-0.025em] [font-stretch:112%]">
          Inmotion
        </span>
        {!compact && (
          <span className="mt-1 text-sm leading-none text-bone/75">
            Energy Limited
          </span>
        )}
      </span>
    </Link>
  );
}
