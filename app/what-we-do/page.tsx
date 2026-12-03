import type { Metadata } from "next";
import type { BusinessAreaSlug } from "@/lib/types";
import { businessAreas } from "@/lib/data/services";
import { PageHero } from "@/components/ui/page-hero";
import { CTASection } from "@/components/ui/cta-section";
import { DisciplineChapter } from "@/components/corporate/discipline-chapter";

export const metadata: Metadata = {
  title: { absolute: "What We Do | Inmotion Energy Limited" },
  description:
    "Asset development, exploration, operation and maintenance, and oil & gas services in Nigeria.",
  alternates: { canonical: "/what-we-do" },
};

const chapterAlt: Record<BusinessAreaSlug, string> = {
  "asset-development":
    "Industrial access road and storage infrastructure at night, with refinery structures lit in the distance.",
  exploration:
    "Offshore production platform illuminated at dusk, with its flare stack burning against the sky.",
  "operation-and-maintenance": "A gas compressor package with its pipework and valves.",
  "oil-and-gas-services":
    "Welder in protective equipment joining a large steel pipe in a fabrication workshop.",
};

const chapterLayout: Record<
  BusinessAreaSlug,
  { imageSide: "left" | "right"; tone: "dark" | "light" }
> = {
  "asset-development": { imageSide: "right", tone: "light" },
  exploration: { imageSide: "left", tone: "dark" },
  "operation-and-maintenance": { imageSide: "right", tone: "light" },
  "oil-and-gas-services": { imageSide: "left", tone: "dark" },
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero

        size="lg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "What we do" },
        ]}
        title="What we do"
        intro="Asset development, exploration, operation and maintenance, and oil and gas services."
        backdrop={{ src: "/images/offshore-day.jpg", alt: "An offshore production platform with its flare lit." }}
        
      />

      {businessAreas.map((area) => (
        <DisciplineChapter
          key={area.slug}
          area={area}
          imageAlt={chapterAlt[area.slug]}
          imageSide={chapterLayout[area.slug].imageSide}
          tone={chapterLayout[area.slug].tone}
        />
      ))}

      <CTASection
        variant="flame"
        title="Talk to us"
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Equipment catalogue", href: "/equipment" }}
      />
    </>
  );
}
