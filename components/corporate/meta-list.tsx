import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MetaItem = {
  label: string;
  value: ReactNode;
  href?: string;
};

/**
 * A quiet definition list for company facts and page-level metadata.
 * Only supply verified information here — nothing in this list is fictional.
 */
export function MetaList({
  items,
  tone = "light",
  className,
}: {
  items: MetaItem[];
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "border-t",
        tone === "dark" ? "border-bone/20" : "border-charcoal/25",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className={cn(
            "grid grid-cols-1 gap-1.5 border-b py-4 sm:grid-cols-3 sm:gap-4",
            tone === "dark" ? "border-bone/10" : "border-charcoal/10",
          )}
        >
          <dt
            className={cn(
              "text-sm sm:pt-1",
              tone === "dark" ? "text-bone/65" : "text-charcoal/75",
            )}
          >
            {item.label}
          </dt>
          <dd
            className={cn(
              "text-base leading-relaxed sm:col-span-2",
              tone === "dark" ? "text-bone/80" : "text-charcoal/85",
            )}
          >
            {item.href ? (
              <a
                href={item.href}
                className={cn(
                  "underline decoration-1 underline-offset-4 transition-colors",
                  tone === "dark"
                    ? "decoration-bone/25 hover:text-orange"
                    : "decoration-charcoal/25 hover:text-crimson-deep",
                )}
              >
                {item.value}
              </a>
            ) : (
              item.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
