import type { BusinessAreaSlug } from "@/lib/types";

export type Clip = "offshore-crew" | "offshore-helideck" | "north-sea-platform" | "seismic-vibrator";

export const areaClip: Record<BusinessAreaSlug, Clip> = {
  "asset-development": "north-sea-platform",
  exploration: "seismic-vibrator",
  "oil-and-gas-services": "offshore-crew",
};
