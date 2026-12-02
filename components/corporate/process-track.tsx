"use client";

import { motion } from "motion/react";
import type { ProcessStep } from "@/lib/types";
import { accentRule, type Accent } from "@/components/corporate/accent";
import { cn } from "@/lib/utils";

/** Stages side by side, swiped on small screens, each under a rule that draws across. */
export function ProcessTrack({
  steps,
  tone = "light",
  accent = "orange",
  className,
}: {
  steps: ProcessStep[];
  tone?: "dark" | "light";
  accent?: Accent;
  className?: string;
}) {
  return (
    <ol tabIndex={0} aria-label="Stages" className={cn("rail lg:grid lg:grid-cols-4 lg:gap-8", className)}>
      {steps.map((step, index) => (
        <li key={step.title}>
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0.02 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className={cn("block h-[3px] origin-left", accentRule[accent][tone])}
          />
          <h3
            className={cn(
              "mt-5 font-display text-display-sm font-semibold",
              tone === "dark" ? "text-bone" : "text-charcoal",
            )}
          >
            {step.title}
          </h3>
          <p className={cn("mt-2.5 leading-relaxed", tone === "dark" ? "text-bone/75" : "text-body")}>
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
