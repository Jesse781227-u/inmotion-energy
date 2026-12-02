"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { TextLink } from "@/components/ui/button";

/** Footage grows out of the text column to fill the screen, then holds. */
export function CompanyFilm() {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  const side = useTransform(smooth, [0, 0.75], [27, 0]);
  const top = useTransform(smooth, [0, 0.75], [16, 0]);
  const radius = useTransform(smooth, [0, 0.75], [24, 0]);
  const clipPath = useTransform(
    [side, top, radius],
    ([s, t, r]) => `inset(${t}% ${s}% ${t}% ${s}% round ${r}px)`,
  );
  const scale = useTransform(smooth, [0, 1], [1.3, 1]);

  useEffect(() => {
    const element = video.current;
    if (!element || reduced) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void element.play().catch(() => undefined);
      else element.pause();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section className="bg-paper text-charcoal">
      <div className="shell grid gap-8 pb-16 pt-section lg:grid-cols-12 lg:gap-10">
        <h2 className="display text-display-lg lg:col-span-8">
          Working across Nigeria’s oil and gas industry from Abuja.
        </h2>
        <div className="flex flex-col items-start gap-6 self-end lg:col-span-4">
          <TextLink href="/about" tone="light">
            About the company
          </TextLink>
        </div>
      </div>
      <div ref={ref} className={reduced ? undefined : "h-[210vh]"}>
        <div className={reduced ? "relative h-[70vh]" : "sticky top-0 h-[100svh] overflow-hidden"}>
          <motion.div style={reduced ? undefined : { clipPath }} className="absolute inset-0">
            <motion.video
              ref={video}
              style={reduced ? undefined : { scale }}
              className="h-full w-full object-cover"
              src="/videos/refinery-night.mp4"
              poster="/images/video-poster.jpg"
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="A refinery at night, lit and running."
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
