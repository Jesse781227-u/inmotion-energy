"use client";

import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradientId = `logo-flame-${uid}`;

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="4" y1="36" x2="24" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E11D48" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <path d="M3 37.5 15.5 8.5h8L11 37.5H3Z" fill={`url(#${gradientId})`} />
      <path d="M20.5 37.5 33 8.5h8L28.5 37.5h-8Z" fill="currentColor" />
      <path d="M18.9 30.1H26.2" stroke="#E11D48" strokeWidth="1.4" />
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
