"use client";

import { useEffect, useRef } from "react";
import { useExperienceStore, WATERLINE } from "@/src/store/useExperienceStore";

const WATER_DEPTH = 150;

/** Scroll progress to metres: +30 above the sea, -150 at the seabed. */
function depthAt(p: number) {
  return p < WATERLINE ? 30 * (1 - p / WATERLINE) : -WATER_DEPTH * Math.min(1, (p - WATERLINE) / (1 - WATERLINE));
}

/** Hydrostatic pressure (bar) and water temperature in a tropical sea. */
function conditions(depth: number) {
  if (depth >= 0) return { bar: 1, celsius: 29 };
  return { bar: 1 - depth * 0.1006, celsius: 28 + (depth / WATER_DEPTH) * 11 };
}

/** Written straight to the DOM so scrolling never re-renders React. */
export function TelemetryHUD() {
  const depth = useRef<HTMLElement>(null);
  const pressure = useRef<HTMLElement>(null);
  const temperature = useRef<HTMLElement>(null);

  useEffect(() => {
    const write = (p: number) => {
      const metres = depthAt(p);
      const { bar, celsius } = conditions(metres);
      const sign = metres > 0.5 ? "+" : metres < -0.5 ? "−" : "";
      if (depth.current) depth.current.textContent = `${sign}${Math.abs(Math.round(metres)).toLocaleString("en")} m`;
      if (pressure.current) pressure.current.textContent = `${Math.round(bar)} bar`;
      if (temperature.current) temperature.current.textContent = `${Math.round(celsius)} °C`;
    };
    write(useExperienceStore.getState().scrollProgress);
    return useExperienceStore.subscribe((state, previous) => {
      if (state.scrollProgress !== previous.scrollProgress) write(state.scrollProgress);
    });
  }, []);

  const value = "tabular-nums text-bone";
  return (
    <dl
      className="pointer-events-none absolute right-gutter top-24 grid gap-3 text-right text-[0.95rem] text-bone/75 transition-opacity duration-500 [text-shadow:0_1px_14px_rgba(6,20,26,0.7)] lg:top-auto lg:bottom-[10vh]"
    >
      <div>
        <dt>Depth</dt>
        <dd ref={depth} className={`${value} font-display text-3xl font-medium lg:text-5xl`} />
      </div>
      <div className="hidden justify-end gap-8 lg:flex">
        <div>
          <dt>Pressure</dt>
          <dd ref={pressure} className={`${value} text-xl`} />
        </div>
        <div>
          <dt>Temperature</dt>
          <dd ref={temperature} className={`${value} text-xl`} />
        </div>
      </div>
    </dl>
  );
}
