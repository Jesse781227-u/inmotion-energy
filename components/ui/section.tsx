import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  intro,
  tone = "dark",
  className,
  titleClassName,
  action,
}: {
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
  action?: ReactNode;
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-10", className)}>
      <h2
        className={cn(
          "display text-display-md lg:col-span-7",
          tone === "dark" ? "text-bone" : "text-charcoal",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {(intro || action) && (
        <div className={cn(
            "flex flex-col items-start gap-5 self-end lg:col-span-4 lg:col-start-9",
            !intro && "lg:items-end",
          )}>
          {intro && (
            <div
              className={cn(
                "max-w-md text-base leading-relaxed",
                tone === "dark" ? "text-bone/70" : "text-body",
              )}
            >
              {intro}
            </div>
          )}
          {action}
        </div>
      )}
    </div>
  );
}

export function Tag({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={cn("text-sm", tone === "dark" ? "text-bone/70" : "text-charcoal/70", className)}>
      {children}
    </span>
  );
}
