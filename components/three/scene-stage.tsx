"use client";

import { useEffect, useRef, useState } from "react";

export type SceneQuality = "low" | "high";

function supportsWebGL() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

/** Decides whether to run WebGL, at what quality, and only while on screen. */
export function useScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const [near, setNear] = useState(false);
  const [active, setActive] = useState(false);
  const [quality, setQuality] = useState<SceneQuality>("high");

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setUnsupported(!supportsWebGL());
    const update = () => setEnabled(!query.matches && supportsWebGL());
    update();
    query.addEventListener("change", update);
    setQuality(
      window.innerWidth < 900 || (navigator.hardwareConcurrency ?? 8) <= 4 ? "low" : "high",
    );
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    // Load early, render only when visible.
    const loader = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: "100% 0px",
    });
    const visible = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    loader.observe(element);
    visible.observe(element);
    return () => {
      loader.disconnect();
      visible.disconnect();
    };
  }, []);

  return { ref, active, quality, show: enabled && near, unsupported };
}
