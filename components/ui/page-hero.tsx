"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function Breadcrumb({
  items,
  tone = "dark",
}: {
  items: { label: string; href?: string }[];
  tone?: "dark" | "light";
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-2 text-sm",
          tone === "dark" ? "text-bone/65" : "text-charcoal/65",
        )}
      >
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link
                href={item.href}
                className={cn(
                  "transition-colors",
                  tone === "dark" ? "hover:text-bone" : "hover:text-charcoal",
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The frame opens from inset to full bleed while the photograph settles inside it. */
function OpeningImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.1"] });
  const { scrollYProgress: through } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const inset = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const clipPath = useTransform([inset, radius], ([i, r]) => `inset(0 ${i}% 0 ${i}% round ${r}px)`);
  const y = useTransform(through, [0, 1], ["-9%", "9%"]);

  return (
    <motion.div
      ref={ref}
      style={reduced ? undefined : { clipPath }}
      className="relative mt-14 h-[52vh] min-h-[18rem] overflow-hidden sm:mt-20 sm:h-[76vh]"
    >
      <motion.div style={reduced ? undefined : { y, scale: 1.2 }} className="absolute inset-0">
        <Image src={src} alt={alt} fill priority sizes="100vw" className="object-cover" />
      </motion.div>
    </motion.div>
  );
}

export function PageHero({
  title,
  intro,
  aside,
  image,
  imageAlt,
  breadcrumb,
  backdrop,
  size = "md",
}: {
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  image?: string;
  imageAlt?: string;
  breadcrumb?: { label: string; href?: string }[];
  /** A full-screen photograph behind the heading. */
  backdrop?: { src: string; alt: string };
  size?: "md" | "lg";
}) {
  const reduced = useReducedMotion();
  const heading = (
    <div className="shell relative">
      {breadcrumb && <Breadcrumb items={breadcrumb} />}
      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden pb-[0.1em]">
            <motion.h1
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease }}
              className={cn(
                "display text-bone",
                size === "lg" ? "text-display-xl" : "text-display-lg",
              )}
            >
              {title}
            </motion.h1>
          </div>
          {intro && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-bone/75"
            >
              {intro}
            </motion.div>
          )}
        </div>
        {aside && <div className="self-end lg:col-span-4 lg:justify-self-end">{aside}</div>}
      </div>
    </div>
  );

  if (backdrop) {
    return (
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pb-16 pt-40">
        <motion.div
          initial={reduced ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          className="absolute inset-0"
        >
          <Image src={backdrop.src} alt={backdrop.alt} fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
        {heading}
      </section>
    );
  }

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-ink pt-[calc(84px+clamp(3rem,6vw,5.5rem))]",
        !image && "pb-section",
      )}
    >
      {heading}
      {image && <OpeningImage src={image} alt={imageAlt ?? ""} />}
    </section>
  );
}
