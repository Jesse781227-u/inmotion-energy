"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { TextLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getTool, tools } from "@/src/data/tools";
import { useExperienceStore } from "@/src/store/useExperienceStore";

const ease = [0.16, 1, 0.3, 1] as const;

export function MachineryControls() {
  const zone = useExperienceStore((state) => state.activeZone);
  const activeTool = useExperienceStore((state) => state.activeTool);
  const explode = useExperienceStore((state) => state.explodeAmount);
  const selected = useExperienceStore((state) => state.selectedPart);
  const setTool = useExperienceStore((state) => state.setTool);
  const setExplode = useExperienceStore((state) => state.setExplode);
  const selectPart = useExperienceStore((state) => state.selectPart);
  const tool = getTool(activeTool);
  const part = tool.parts.find((item) => item.mesh === selected);

  return (
    <AnimatePresence>
      {zone === 4 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="pointer-events-none absolute inset-0 z-20"
        >
          <div className="shell flex h-full flex-col justify-between pb-[5vh] pt-24 lg:pb-[8vh] lg:pt-28">
            <div className="max-w-md">
              <h2 className="display text-display-md text-bone lg:text-display-lg">{tool.name}</h2>
              <p className="mt-3 max-w-sm leading-relaxed text-bone/80 lg:mt-5 lg:text-lg">{tool.summary}</p>
              <TextLink href="/equipment" className="pointer-events-auto mt-4">
                Browse equipment
              </TextLink>
            </div>

            <div className="grid gap-4 lg:gap-6">
              <div role="group" aria-label="Tool" className="pointer-events-auto flex flex-wrap gap-2">
                {tools.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === activeTool}
                    onClick={() => setTool(item.id)}
                    className={cn(
                      "rounded-full border px-4 py-2.5 text-[0.95rem] font-medium transition-colors",
                      item.id === activeTool
                        ? "border-bone bg-bone text-ink"
                        : "border-bone/30 bg-ink/40 text-bone hover:border-bone",
                    )}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="pointer-events-auto flex max-w-md items-center gap-4">
                <button
                  type="button"
                  onClick={() => setExplode(explode > 0.5 ? 0 : 1)}
                  className="w-28 shrink-0 rounded-full bg-orange px-4 py-2.5 text-[0.95rem] font-medium text-ink transition-colors hover:bg-bone"
                >
                  {explode > 0.5 ? "Assemble" : "Take apart"}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explode}
                  aria-label="Exploded view"
                  onChange={(event) => setExplode(Number(event.target.value))}
                  className="h-6 w-full cursor-pointer accent-orange"
                />
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {part && (
              <motion.aside
                key={part.mesh}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, ease }}
                aria-live="polite"
                className="pointer-events-auto absolute inset-x-5 bottom-[26vh] rounded-2xl bg-bone p-6 text-charcoal sm:left-auto sm:w-80 lg:bottom-auto lg:right-gutter lg:top-1/2 lg:-translate-y-1/2"
              >
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => selectPart(null)}
                  className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full hover:bg-charcoal/10"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                <h3 className="pr-10 font-display text-xl font-semibold tracking-[-0.02em]">{part.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{part.description}</p>
                <dl className="mt-4 text-[0.95rem]">
                  {part.specs.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-5 border-t border-charcoal/15 py-2">
                      <dt className="text-charcoal/70">{label}</dt>
                      <dd className="text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </motion.aside>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
