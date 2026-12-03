"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { businessAreas } from "@/lib/data/services";
import { useScene } from "@/components/three/scene-stage";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";
import { TelemetryHUD } from "@/src/components/ui/TelemetryHUD";
import { frameState, useExperienceStore } from "@/src/store/useExperienceStore";

const SceneContainer = dynamic(() => import("@/src/components/canvas/SceneContainer"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

/** Where each business area is told, as [enter, full, leave, gone]. */
const chapters = [
  { slug: "operation-and-maintenance", range: [0.26, 0.3, 0.37, 0.41], label: "Operation & maintenance" },
  { slug: "oil-and-gas-services", range: [0.45, 0.5, 0.56, 0.6], label: "Oil & gas services" },
  { slug: "exploration", range: [0.63, 0.68, 0.74, 0.78], label: "Exploration" },
  { slug: "asset-development", range: [0.82, 0.87, 0.97, 1], label: "Asset development" },
] as const;

/** The opening statement and the ways in, on a solid sheet below the view. */
function HeroSheet() {
  return (
    <div className="overflow-hidden bg-paper pb-6 pt-5 text-charcoal sm:pb-9 sm:pt-8 lg:pb-11 lg:pt-10">
      <div className="shell">
      <h1 className="hero-line display whitespace-nowrap leading-[1.04]">
        Powering the development of tomorrow’s energy assets.
      </h1>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:mt-6 sm:gap-x-8 sm:gap-y-1 md:flex md:flex-wrap md:justify-between">
        {businessAreas.map((area) => ({ href: `/what-we-do/${area.slug}`, label: area.title })).map(
          ({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="inline-block whitespace-nowrap py-1.5 text-[clamp(0.75rem,3.5vw,1.125rem)] font-medium underline decoration-charcoal/30 decoration-1 underline-offset-[6px] transition-colors hover:text-crimson hover:decoration-crimson lg:text-xl"
              >
                {label}
              </Link>
            </li>
          ),
        )}
      </ul>
      </div>
    </div>
  );
}

/** Reduced motion: the same content, stacked, with a still image. */
function Fallback() {
  return (
    <section className="bg-ink">
      <div className="flex min-h-[100svh] flex-col">
        <div className="relative min-h-[14rem] flex-1">
          <Image src="/images/offshore-dusk.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />
        </div>
        <HeroSheet />
      </div>
      <div className="shell grid gap-12 py-section md:grid-cols-2 xl:grid-cols-4">
        {chapters.map(({ slug, label }) => {
          const area = businessAreas.find((item) => item.slug === slug)!;
          return (
            <div key={slug}>
              <h2 className="display text-display-sm text-bone">{area.title}</h2>
              <p className="mt-4 leading-relaxed text-bone/75">{area.strapline}</p>
              <TextLink href={`/what-we-do/${slug}`} className="mt-5">
                {label}
              </TextLink>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Panel({ children, onFocus }: { children: ReactNode; onFocus: () => void }) {
  return (
    <div data-panel onFocus={onFocus} className="pointer-events-none absolute inset-x-0 bottom-0 pb-[10vh] opacity-0">
      <div className="shell">{children}</div>
    </div>
  );
}

const build = [0.16, 1, 0.3, 1] as const;

/** The logo assembles itself: the pale panel rises, the band slides down onto it, the fold opens. */
function BuildMark() {
  const reduced = useReducedMotion();
  const piece = (delay: number) => ({ duration: reduced ? 0 : 0.9, delay: reduced ? 0 : delay, ease: build });
  return (
    <motion.svg
      viewBox="95 90 1065 1000"
      fill="none"
      aria-hidden="true"
      className="h-16 w-16 overflow-visible text-bone sm:h-20 sm:w-20"
      animate={reduced ? undefined : { scale: [1, 1.045, 1] }}
      transition={{ duration: 2.2, delay: 1.7, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="build-band" x1="640" y1="600" x2="870" y2="830" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF7A00" />
          <stop offset="0.55" stopColor="#FF2A1F" />
          <stop offset="1" stopColor="#FF0A3C" />
        </linearGradient>
        <linearGradient id="build-fold" x1="930" y1="760" x2="1150" y2="1060" gradientUnits="userSpaceOnUse">
          <stop stopColor="#86003F" />
          <stop offset="0.6" stopColor="#D0062F" />
          <stop offset="1" stopColor="#FF3A0A" />
        </linearGradient>
      </defs>
      <motion.path
        d="M107 550 635 100 888 333 107 1012Z"
        fill="currentColor"
        style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}
        initial={{ opacity: 0, scale: 0.55, x: -40, y: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
        transition={piece(0.1)}
      />
      <motion.path
        d="M355 845 915 355 1148 577 590 1082Z"
        fill="url(#build-band)"
        initial={{ opacity: 0, x: 260, y: -230 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={piece(0.55)}
      />
      <motion.path
        d="M890 818 1148 577 1148 1082Z"
        fill="url(#build-fold)"
        style={{ transformBox: "fill-box", transformOrigin: "100% 0%" }}
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={piece(1.05)}
      />
    </motion.svg>
  );
}

/** Covers the page until the opening scene has loaded and drawn its first frame. */
function LoadingCover({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="cover"
          role="status"
          aria-label="Loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink"
        >
          <motion.div exit={{ scale: 1.15 }} transition={{ duration: 0.9, ease: build }}>
            <BuildMark />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** One descent on one scroll: from the platform, through the surface, to the seabed. */
export function Experience() {
  const section = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { ref, active, quality, show, unsupported } = useScene();
  const [ready, setReady] = useState(false);
  const still = reduced || unsupported;
  const [gaveUp, setGaveUp] = useState(false);
  const loading = !still && !ready && !gaveUp;
  const scroll = useSmoothScroll();

  // Hold the page at the top while the scene loads; never longer than 40 seconds.
  useEffect(() => {
    if (!loading) return;
    window.scrollTo(0, 0);
    scroll.stop();
    // Capture phase, so the smooth scroller never sees these events.
    const block = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    const keys = (event: KeyboardEvent) => {
      if ([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "End", "Home"].includes(event.key)) block(event);
    };
    window.addEventListener("wheel", block, { passive: false, capture: true });
    window.addEventListener("touchmove", block, { passive: false, capture: true });
    window.addEventListener("keydown", keys, true);
    const timer = window.setTimeout(() => setGaveUp(true), 40000);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("wheel", block, true);
      window.removeEventListener("touchmove", block, true);
      window.removeEventListener("keydown", keys, true);
      scroll.start();
    };
  }, [loading, scroll]);

  // The camera keeps the platform centred in what the sheet leaves uncovered.
  useEffect(() => {
    const element = sheet.current;
    if (!element || still) return;
    const observer = new ResizeObserver(() => {
      frameState.sheet = element.offsetHeight;
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [still]);

  useEffect(() => {
    const element = section.current;
    if (!element || still) return;
    gsap.registerPlugin(ScrollTrigger);
    const { setScrollProgress } = useExperienceStore.getState();
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => setScrollProgress(self.progress),
          onRefresh: (self) => setScrollProgress(self.progress),
        },
      });
      const clickable = (panel: HTMLElement) => () => {
        panel.style.pointerEvents = Number(gsap.getProperty(panel, "opacity")) > 0.5 ? "auto" : "none";
      };
      const rest = gsap.utils.toArray<HTMLElement>("[data-panel]", element);
      timeline.fromTo(sheet.current, { yPercent: 0 }, { yPercent: 102, duration: 0.13 }, 0.01);
      timeline.fromTo("[data-after-hero]", { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.1);
      rest.forEach((panel, i) => {
        const [enter, full, leave, gone] = chapters[i].range;
        const onUpdate = clickable(panel);
        timeline.fromTo(panel, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: full - enter, onUpdate }, enter);
        timeline.to(panel, { opacity: 0, y: -60, duration: gone - leave, onUpdate }, leave);
      });
      // Makes the timeline exactly one unit long, so positions read as scroll progress.
      timeline.set({}, {}, 1);
    }, element);
    return () => context.revert();
  }, [still]);

  if (still) return <Fallback />;

  const goTo = (point: number) => {
    const element = section.current;
    if (!element) return;
    const target = element.offsetTop + (element.offsetHeight - window.innerHeight) * point;
    // Keyboard focus on an off-stage link brings its scene into view.
    if (Math.abs(window.scrollY - target) > window.innerHeight * 0.5) window.scrollTo(0, target);
  };

  return (
    <section ref={section} className="relative h-[700vh] bg-ink">
      <LoadingCover show={loading} />
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={ref} className="absolute inset-0">
          {show && (
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <SceneContainer active={active} quality={quality} onReady={() => setReady(true)} />
            </motion.div>
          )}
        </div>
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />
          <div data-after-hero className="absolute inset-0 opacity-0 bg-[linear-gradient(to_top,rgba(4,28,40,0.92),rgba(4,28,40,0.42)_48%,transparent_74%)] lg:bg-[radial-gradient(ellipse_72%_95%_at_4%_88%,rgba(4,32,46,0.86),transparent_74%)]" />
        </div>

        <div ref={sheet} onFocus={() => goTo(0)} className="absolute inset-x-0 bottom-0 z-10">
          <HeroSheet />
        </div>
        {chapters.map(({ slug, range, label }) => {
          const area = businessAreas.find((item) => item.slug === slug)!;
          return (
            <Panel key={slug} onFocus={() => goTo((range[1] + range[2]) / 2)}>
              <div className="max-w-lg">
                <h2 className="display text-display-lg text-bone">{area.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-bone/85">{area.strapline}</p>
                <ButtonLink href={`/what-we-do/${slug}`} variant="secondary" size="lg" className="mt-7">
                  {label}
                </ButtonLink>
              </div>
            </Panel>
          );
        })}
        <div data-after-hero className="opacity-0">
          <TelemetryHUD />
        </div>
      </div>
    </section>
  );
}
