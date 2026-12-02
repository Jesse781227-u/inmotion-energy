"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Copy, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyState = "idle" | "copied" | "error";

export function ShareButtons({
  title,
  url,
  className,
}: {
  title: string;
  url: string;
  className?: string;
}) {
  const [currentUrl, setCurrentUrl] = useState(url);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(`${window.location.origin}${pathname}`);
    }

    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, [pathname]);

  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    currentUrl,
  )}`;
  const xHref = `https://twitter.com/intent/tweet?url=${encodeURIComponent(
    currentUrl,
  )}&text=${encodeURIComponent(title)}`;

  const scheduleReset = () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState("idle"), 3000);
  };

  const copyLink = async () => {
    const value = currentUrl;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const field = document.createElement("textarea");
        field.value = value;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        document.body.removeChild(field);
      }
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }

    scheduleReset();
  };

  const buttonClass =
    "group/share inline-flex h-10 w-10 items-center justify-center border border-charcoal/20 text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-bone";

  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-center gap-2">
        <a
          href={linkedInHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share "${title}" on LinkedIn`}
          className={buttonClass}
        >
          <Linkedin aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
        <a
          href={xHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share "${title}" on X`}
          className={buttonClass}
        >
          <span
            aria-hidden="true"
            className="font-display text-base font-semibold leading-none"
          >
            X
          </span>
        </a>
        <button
          type="button"
          onClick={copyLink}
          aria-label="Copy link to this page"
          className={buttonClass}
        >
          {copyState === "copied" ? (
            <Check aria-hidden="true" className="h-3.5 w-3.5" />
          ) : (
            <Copy aria-hidden="true" className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={cn(
          "mt-3 min-h-[1rem] text-sm",
          copyState === "error" ? "text-crimson" : "text-charcoal/60",
        )}
      >
        {copyState === "copied" && "Link copied to clipboard"}
        {copyState === "error" && "Copy failed — select the address bar"}
        {copyState === "idle" && "LinkedIn · X · copy link"}
      </p>
    </div>
  );
}
