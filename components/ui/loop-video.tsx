"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import type { Clip } from "@/lib/data/footage";

/** Silent background footage. Loads near the screen, plays only on it, and stays still under reduced motion. */
export function LoopVideo({ clip, className }: { clip: Clip; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        video.src = `/videos/${clip}${window.innerWidth < 768 ? "-sm" : ""}.mp4`;
      },
      { rootMargin: "60% 60%" },
    );
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    });
    near.observe(video);
    visible.observe(video);
    return () => {
      near.disconnect();
      visible.disconnect();
      video.pause();
    };
  }, [clip, reduced]);

  return (
    <video
      ref={ref}
      className={className}
      poster={`/videos/${clip}.jpg`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
