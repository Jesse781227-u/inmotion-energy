import { create } from "zustand";
import type { Texture } from "three";
import type { ToolId } from "@/src/data/tools";

export type Zone = 1 | 2 | 3 | 4;

type ExperienceState = {
  /** 0 at the top of the experience, 1 at the end */
  scrollProgress: number;
  activeZone: Zone;
  /** 0 assembled, 1 fully exploded */
  explodeAmount: number;
  /** True once the visitor moves the slider; scroll stops driving the explosion. */
  explodeTouched: boolean;
  activeTool: ToolId;
  selectedPart: string | null;
  setScrollProgress: (value: number) => void;
  setExplode: (value: number) => void;
  setTool: (tool: ToolId) => void;
  selectPart: (part: string | null) => void;
};

/** Scroll progress at which the camera meets the water. */
export const WATERLINE = 0.4;

export const zoneAt = (p: number): Zone => (p < WATERLINE ? 1 : 2);

const ramp = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export const useExperienceStore = create<ExperienceState>((set, get) => ({
  scrollProgress: 0,
  activeZone: 1,
  explodeAmount: 0,
  explodeTouched: false,
  activeTool: "tricone",
  selectedPart: null,
  setScrollProgress: (value) => {
    const activeZone = zoneAt(value);
    const { explodeTouched, explodeAmount, selectedPart } = get();
    set({
      scrollProgress: value,
      activeZone,
      explodeAmount: explodeTouched ? explodeAmount : ramp(0.88, 0.97, value),
      selectedPart: activeZone === 4 ? selectedPart : null,
    });
  },
  setExplode: (value) => set({ explodeAmount: value, explodeTouched: true }),
  setTool: (activeTool) => set({ activeTool, selectedPart: null }),
  selectPart: (selectedPart) => set({ selectedPart }),
}));

/**
 * Values that change every frame. Plain object, never subscribed to, so the
 * render loop can share them without touching React.
 */
export const frameState = {
  /** Scroll progress after camera damping */
  p: 0,
  time: 0,
  cameraY: 40,
  /** Height in pixels of the sheet that opens the page */
  sheet: 0,
  /** 0 in air, 1 under water */
  under: 0,
  /** Drag rotation in the inspector, radians */
  spin: 0,
  spinVelocity: 0,
  dragging: false,
  /** The sky HDRI, once loaded */
  sky: null as Texture | null,
};
