import type { Metadata } from "next";
import type { BusinessAreaSlug, ProcessStep } from "@/lib/types";
import { businessAreas } from "@/lib/data/services";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section";
import { DemoNotice } from "@/components/ui/demo-notice";
import { TextLink } from "@/components/ui/button";
import { CTASection } from "@/components/ui/cta-section";
import { DisciplineChapter } from "@/components/corporate/discipline-chapter";
import { ProcessTrack } from "@/components/corporate/process-track";
import { EditorialRows } from "@/components/corporate/editorial-rows";

export const metadata: Metadata = {
  title: { absolute: "What We Do | Inmotion Energy Limited" },
  description:
    "Three connected business areas — oil and gas asset development, exploration and oil & gas services — and the integrated operating logic that connects them.",
  alternates: { canonical: "/what-we-do" },
};

const chapterAlt: Record<BusinessAreaSlug, string> = {
  "asset-development":
    "Industrial access road and storage infrastructure at night, with refinery structures lit in the distance.",
  exploration:
    "Offshore production platform illuminated at dusk, with its flare stack burning against the sky.",
  "oil-and-gas-services":
    "Welder in protective equipment joining a large steel pipe in a fabrication workshop.",
};

const chapterLayout: Record<
  BusinessAreaSlug,
  { imageSide: "left" | "right"; tone: "dark" | "light" }
> = {
  "asset-development": { imageSide: "right", tone: "light" },
  exploration: { imageSide: "left", tone: "dark" },
  "oil-and-gas-services": { imageSide: "right", tone: "light" },
};

const overviewSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Frame",
    description:
      "Clarify the decision, the evidence available and the constraints that matter before technical work begins.",
  },
  {
    index: "02",
    title: "Integrate",
    description:
      "Bring subsurface, facilities, commercial and operational workstreams onto one shared technical basis.",
  },
  {
    index: "03",
    title: "Deliver",
    description:
      "Coordinate scopes, interfaces and field activity with visible supervision and traceable reporting.",
  },
  {
    index: "04",
    title: "Assure",
    description:
      "Verify quality, integrity and HSE performance against agreed criteria, then carry the lessons forward.",
  },
];

const integrationPoints = [
  {
    title: "One data basis",
    description:
      "Subsurface interpretation, facilities assumptions and field constraints held in one place, with uncertainty stated rather than smoothed over.",
  },
  {
    title: "One decision framework",
    description:
      "Opportunities compared on the same criteria — value, risk, schedule and operability — so trade-offs are visible.",
  },
  {
    title: "One delivery thread",
    description:
      "The people who plan the work stay close to the field where it is delivered, and to the evidence it produces.",
  },
];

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
        intro="Asset development, exploration and oil and gas services."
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

      {/* Integrated work */}
      <section className="relative overflow-hidden bg-ink-soft py-section">
        <div className="shell relative">
          <SectionHeader

            tone="dark"
            title="How the three areas connect"
            
          />
          <EditorialRows tone="dark" className="mt-12 lg:mt-16" items={integrationPoints} />
          <DemoNotice className="mt-8">
            Illustrative.
          </DemoNotice>
        </div>
      </section>

      {/* Process strip */}
      <section className="relative overflow-hidden bg-mist py-section text-charcoal">
        <div className="shell relative">
          <SectionHeader

            tone="light"
            title="How the work runs"
            action={
              <TextLink href="/about" tone="light">
                The approach
              </TextLink>
            }
          />
          <ProcessTrack
            steps={overviewSteps}
            tone="light"
            accent="crimson"
            className="mt-12 lg:mt-16"
          />
        </div>
      </section>
      <CTASection
        variant="flame"
        title="Which decision comes next?"
        body="Tell us where the work stands and what the next phase has to support."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Contact the office", href: "/contact" }}
      />
    </>
  );
}
