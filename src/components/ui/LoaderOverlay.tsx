"use client";

import { useProgress } from "@react-three/drei";
import { motion } from "motion/react";

/** Real asset progress for the opening scene. */
export default function LoaderOverlay({ ready }: { ready: boolean }) {
  const progress = useProgress((state) => state.progress);
  const value = ready ? 100 : Math.round(progress);
  return (
    <div
      role="progressbar"
      aria-label="Loading the scene"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className="h-[2px] w-full overflow-hidden bg-bone/15"
    >
      <motion.div
        initial={{ scaleX: 0.04 }}
        animate={{ scaleX: Math.max(0.04, value / 100) }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="h-full origin-left bg-orange"
      />
    </div>
  );
}
