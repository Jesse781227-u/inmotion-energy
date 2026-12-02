"use client";

import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/** Pins to the screen and turns scrolling down into movement sideways. */
export function HorizontalScroll({
  children,
  label,
  className,
  trackClassName,
}: {
  children: ReactNode;
  label: string;
  className?: string;
  trackClassName?: string;
}) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const distance = useRef(0);
  const [extra, setExtra] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (value) => -value * distance.current);

  useEffect(() => {
    const element = track.current;
    if (!element || reduced) return;
    const measure = () => {
      distance.current = Math.max(0, element.offsetWidth - document.documentElement.clientWidth);
      setExtra(distance.current);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  if (reduced) {
    return (
      <section ref={section} aria-label={label} className={className}>
        <div role="group" aria-label={label} tabIndex={0} className="overflow-x-auto">
          <div className={cn("flex h-[100svh] w-max", trackClassName)}>{children}</div>
        </div>
      </section>
    );
  }

  // Keyboard focus on something off to the side brings it in.
  const onFocus = (event: FocusEvent) => {
    const box = event.target.getBoundingClientRect();
    if (box.left < 0 || box.right > window.innerWidth) window.scrollBy(0, box.left - window.innerWidth * 0.15);
  };

  return (
    <section
      ref={section}
      aria-label={label}
      className={cn("relative", className)}
      style={{ height: `calc(100svh + ${extra}px)` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-clip">
        <motion.div ref={track} style={{ x }} onFocus={onFocus} className={cn("flex h-full w-max", trackClassName)}>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
