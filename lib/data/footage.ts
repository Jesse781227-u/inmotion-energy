import type { BusinessAreaSlug } from "@/lib/types";

/** The photograph behind each business area's opening screen. */
export const areaBackdrop: Record<BusinessAreaSlug, { src: string; alt: string }> = {
  "asset-development": { src: "/images/offshore-dusk.jpg", alt: "An offshore production platform lit at dusk." },
  "operation-and-maintenance": { src: "/images/pumpjack.jpg", alt: "A pumpjack on a producing oil well." },
  exploration: { src: "/images/offshore-aerial.jpg", alt: "A semi-submersible drilling rig." },
  "oil-and-gas-services": { src: "/images/pipeline.jpg", alt: "Crews beside large-bore pipe on a pipeline spread." },
};
