"use client";

import { useProgress } from "@react-three/drei";
import { motion } from "motion/react";

/** Thin bar for real asset progress; the page copy stays readable throughout. */
export default function LoaderOverlay({ ready }: { ready: boolean }) {
  const progress = useProgress((state) => state.progress);
  return (
    <motion.div
      role="progressbar"
      aria-label="Loading the scene"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(ready ? 100 : progress)}
      animate={{ opacity: ready ? 0 : 1 }}
      transition={{ duration: 0.6, delay: ready ? 0.3 : 0 }}
      className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[3px] bg-bone/15"
    >
      <motion.div
        animate={{ scaleX: ready ? 1 : Math.max(0.04, progress / 100) }}
        className="h-full origin-left bg-orange"
      />
    </motion.div>
  );
}
