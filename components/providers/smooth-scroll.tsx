"use client";

import type Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

type ScrollControl = {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | number) => void;
};

const ScrollContext = createContext<ScrollControl>({
  stop: () => undefined,
  start: () => undefined,
  scrollTo: () => undefined,
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setReady(true);
      return;
    }

    let disposed = false;
    let frame = 0;
    let lenis: Lenis | null = null;

    const boot = async () => {
      const { default: LenisConstructor } = await import("lenis");
      if (disposed) return;

      lenis = new LenisConstructor({
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.5,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenisRef.current = lenis;

      const tick = (time: number) => {
        lenis?.raf(time);
        frame = window.requestAnimationFrame(tick);
      };
      frame = window.requestAnimationFrame(tick);
      setReady(true);
    };

    void boot();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      window.setTimeout(() => lenis.resize(), 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, ready]);

  const control = useMemo<ScrollControl>(
    () => ({
      stop: () => {
        lenisRef.current?.stop();
        document.documentElement.style.overflow = "hidden";
      },
      start: () => {
        lenisRef.current?.start();
        document.documentElement.style.overflow = "";
      },
      scrollTo: (target) => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -80 });
        } else if (typeof target === "string") {
          document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: target, behavior: "smooth" });
        }
      },
    }),
    [],
  );

  return <ScrollContext.Provider value={control}>{children}</ScrollContext.Provider>;
}
