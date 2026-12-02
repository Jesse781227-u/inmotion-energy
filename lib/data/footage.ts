import type { BusinessAreaSlug } from "@/lib/types";

export type Clip = "refinery-day" | "pumpjacks" | "wellsite" | "pipe-welding";

export const areaClip: Record<BusinessAreaSlug, Clip> = {
  "asset-development": "refinery-day",
  exploration: "wellsite",
  "oil-and-gas-services": "pipe-welding",
};
