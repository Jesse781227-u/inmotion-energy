"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } },
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
  amount = 0.25,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  amount?: number;
  as?: "div" | "span" | "li";
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Component>
  );
}

const tagMap = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

export function TextReveal({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.035,
  once = true,
  amount = 0.3,
}: {
  text: string;
  as?: keyof typeof tagMap;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  amount?: number;
}) {
  const Component = tagMap[as];
  const words = text.split(" ");

  return (
    <Component
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.14em] align-bottom -mb-[0.14em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: "112%", rotate: 1.5 },
              visible: {
                y: "0%",
                rotate: 0,
                transition: { duration: 0.9, ease },
              },
            }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Component>
  );
}

export function ImageReveal({
  children,
  className,
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced, once]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div
        className="h-full w-full overflow-hidden"
        style={{
          clipPath: visible ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
          transition: `clip-path 1100ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        }}
      >
        <div
          className="relative h-full w-full"
          style={{
            transform: visible ? "scale(1)" : "scale(1.08)",
            transition: `transform 1500ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
