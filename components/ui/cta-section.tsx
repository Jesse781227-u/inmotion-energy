"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CTASection({
  title,
  body,
  primary = { label: "Request a consultation", href: "/consultation" },
  secondary,
  variant = "dark",
  id,
}: {
  title: React.ReactNode;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  variant?: "dark" | "flame";
  id?: string;
}) {
  const flame = variant === "flame";
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 80, 0]);

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        "overflow-hidden py-section",
        flame ? "bg-orange text-ink" : "bg-ink-soft text-bone",
      )}
    >
      <motion.div style={{ y }} className="shell grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 className="display max-w-4xl text-display-lg">{title}</h2>
          {body && (
            <p
              className={cn(
                "mt-6 max-w-xl text-lg leading-relaxed",
                flame ? "text-ink/85" : "text-bone/70",
              )}
            >
              {body}
            </p>
          )}
        </div>
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
          <ButtonLink
            href={primary.href}
            variant={flame ? "light" : "primary"}
            size="lg"
            className={flame ? "hover:border-bone hover:bg-bone" : undefined}
          >
            {primary.label}
          </ButtonLink>
          {secondary && (
            <TextLink
              href={secondary.href}
              tone={flame ? "light" : "dark"}
              className={flame ? "text-ink hover:text-ink" : undefined}
            >
              {secondary.label}
            </TextLink>
          )}
        </div>
      </motion.div>
    </section>
  );
}
