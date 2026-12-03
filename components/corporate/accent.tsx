import type { BusinessAreaSlug } from "@/lib/types";

/**
 * One accent system for the corporate pages.
 * Orange and crimson carry equal weight; each business area leans one way.
 * On light surfaces the deeper tints are used so small labels stay legible.
 */
export type Accent = "orange" | "crimson" | "flame";

export const areaAccent: Record<BusinessAreaSlug, Accent> = {
  "asset-development": "orange",
  exploration: "crimson",
  "operation-and-maintenance": "orange",
  "oil-and-gas-services": "flame",
};

export const accentText: Record<Accent, { dark: string; light: string }> = {
  orange: { dark: "text-orange", light: "text-orange-deep" },
  crimson: { dark: "text-crimson", light: "text-crimson-deep" },
  flame: { dark: "text-orange", light: "text-crimson-deep" },
};

export const accentRule: Record<Accent, { dark: string; light: string }> = {
  orange: { dark: "bg-orange", light: "bg-orange-deep" },
  crimson: { dark: "bg-crimson", light: "bg-crimson-deep" },
  flame: {
    dark: "bg-gradient-to-r from-orange to-crimson",
    light: "bg-gradient-to-r from-orange-deep to-crimson-deep",
  },
};

export const accentBorder: Record<Accent, { dark: string; light: string }> = {
  orange: { dark: "border-orange/55", light: "border-orange-deep/55" },
  crimson: { dark: "border-crimson/55", light: "border-crimson-deep/55" },
  flame: { dark: "border-crimson/55", light: "border-crimson-deep/55" },
};
