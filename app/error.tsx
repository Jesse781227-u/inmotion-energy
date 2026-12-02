"use client";

import { LogoMark } from "@/components/ui/logo";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center gap-6 bg-ink px-6 text-center">
      <LogoMark className="h-12 w-12" />
      <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-bone">
        This page could not load.
      </h1>
      <p className="max-w-md text-base leading-relaxed text-bone/65">
        Something went wrong. The rest of the site is unaffected.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-full bg-orange px-5 py-4 text-sm text-ink"
      >
        Try again
      </button>
    </div>
  );
}
