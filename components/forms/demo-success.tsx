"use client";

import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function DemoSuccess({
  title = "Enquiry captured",
  reference,
  summary,
  children,
  links = [
    { label: "Return home", href: "/" },
    { label: "Equipment catalogue", href: "/equipment" },
  ],
  tone = "dark",
}: {
  title?: string;
  reference: string;
  summary?: { label: string; value: string }[];
  children?: React.ReactNode;
  links?: { label: string; href: string }[];
  tone?: "dark" | "light";
}) {
  const [copied, setCopied] = useState(false);
  const light = tone === "light";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      id="demo-success"
      tabIndex={-1}
      role="status"
      aria-live="polite"
      className={cn(
        "border p-6 sm:p-8",
        light ? "border-charcoal/20 bg-white/40" : "border-orange/30 bg-orange/[0.05]",
      )}
    >
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center bg-orange text-ink"
        >
          <Check className="h-5 w-5" />
        </span>
        <div>
          <h2
            className={cn(
              "mt-2 font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.035em]",
              light ? "text-charcoal" : "text-bone",
            )}
          >
            {title}
          </h2>
        </div>
      </div>
      <p className={cn("mt-5 text-base leading-relaxed", light ? "text-charcoal/65" : "text-bone/60")}>
        Your details were validated and captured in this browser only. No email has
        been sent, no server received the enquiry, and Inmotion Energy has not been
        notified. This is a frontend demonstration of the intended enquiry workflow.
      </p>
      <div
        className={cn(
          "mt-6 flex flex-wrap items-center justify-between gap-3 border-y py-4",
          light ? "border-charcoal/15" : "border-bone/15",
        )}
      >
        <div>
          <p
            className={cn(
              "mt-1 text-[1rem]",
              light ? "text-charcoal" : "text-bone",
            )}
          >
            {reference}
          </p>
        </div>
        <button
          type="button"
          onClick={copy}
          className={cn(
            "flex items-center gap-2 border px-3 py-2 text-sm transition-colors",
            light
              ? "border-charcoal/20 text-charcoal/60 hover:border-crimson hover:text-crimson"
              : "border-bone/20 text-bone/60 hover:border-orange hover:text-orange",
          )}
        >
          <Copy aria-hidden="true" className="h-3 w-3" />
          {copied ? "Copied" : "Copy reference"}
        </button>
      </div>

      {summary && summary.length > 0 && (
        <dl className="mt-6 space-y-2">
          {summary.map((row) => (
            <div key={row.label} className="flex justify-between gap-6 text-base">
              <dt className={light ? "text-charcoal/60" : "text-bone/60"}>{row.label}</dt>
              <dd className={cn("max-w-[65%] text-right", light ? "text-charcoal/75" : "text-bone/70")}>
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {children}

      <div className="mt-8 flex flex-wrap gap-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-sm underline decoration-1 underline-offset-4 transition-colors",
              light
                ? "text-charcoal/60 hover:text-crimson"
                : "text-bone/65 hover:text-orange",
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
