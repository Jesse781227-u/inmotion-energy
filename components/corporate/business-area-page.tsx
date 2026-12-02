import Image from "next/image";
import type { BusinessArea, BusinessAreaSlug, Project } from "@/lib/types";
import { getProject } from "@/lib/data/projects";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { CTASection } from "@/components/ui/cta-section";
import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/cards/project-card";
import { EditorialRows } from "@/components/corporate/editorial-rows";
import { ProcessTrack } from "@/components/corporate/process-track";
import { DownloadBlock } from "@/components/corporate/download-block";
import {
  areaAccent,
  accentText,
} from "@/components/corporate/accent";
import { areaBackdrop } from "@/lib/data/footage";
import { cn } from "@/lib/utils";

const focusVisual: Record<BusinessAreaSlug, { src: string; alt: string }> = {
  "asset-development": {
    src: "/images/refinery-night.jpg",
    alt: "Process towers, pipework and steel structures of an industrial facility lit at night.",
  },
  exploration: {
    src: "/images/core-samples.jpg",
    alt: "Cylindrical rock core samples laid out on a rack for geological description.",
  },
  "oil-and-gas-services": {
    src: "/images/equipment-wellhead.jpg",
    alt: "Wellhead valves, flanges and flow-control equipment at a field location.",
  },
};

const focusSide: Record<BusinessAreaSlug, "left" | "right"> = {
  "asset-development": "right",
  exploration: "left",
  "oil-and-gas-services": "right",
};

const documentation: Record<
  BusinessAreaSlug,
  { title: string; description: string; file: string; meta: string[] }
> = {
  "asset-development": {
    title: "Asset Development Framework",
    description:
      "A conceptual note describing how an opportunity might move from screening through development planning, execution coordination and operations readiness.",
    file: "/documents/asset-development-framework.pdf",
    meta: ["PDF", "Generated on demand", "October 2026"],
  },
  exploration: {
    title: "Exploration Capability Statement",
    description:
      "A demonstration summary of the evaluation, geophysical and portfolio capabilities described on this page.",
    file: "/documents/capability-statement.pdf",
    meta: ["PDF", "Generated on demand", "November 2026"],
  },
  "oil-and-gas-services": {
    title: "Services Capability Statement",
    description:
      "A demonstration summary of the field, integrity, equipment and HSE capabilities described on this page.",
    file: "/documents/capability-statement.pdf",
    meta: ["PDF", "Generated on demand", "November 2026"],
  },
};

const introHeadings: Record<BusinessAreaSlug, string> = {
  "asset-development": "Development is a decision problem before it is an engineering one.",
  exploration: "Measure the uncertainty, then decide what it is worth.",
  "oil-and-gas-services": "Field performance is decided before the work starts.",
};

export function BusinessAreaPage({ area }: { area: BusinessArea }) {
  const accent = areaAccent[area.slug];
  const tone = accentText[accent];
  const visual = focusVisual[area.slug];
  const doc = documentation[area.slug];
  const related = area.relatedProjects
    .map((slug) => getProject(slug))
    .filter((project): project is Project => Boolean(project));

  const ctaVariant = area.slug === "exploration" ? "dark" : "flame";
  
  return (
    <>
      <PageHero

        size="lg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "What we do", href: "/what-we-do" },
          { label: area.shortTitle },
        ]}
        title={area.title}
        intro={area.strapline}
        backdrop={areaBackdrop[area.slug]}
        
      />

      {/* 01 — Introduction */}
      <section className="bg-paper py-section text-charcoal">
        <div className="shell">
          <SectionHeader

            tone="light"
            title={introHeadings[area.slug]}
            intro={area.summary}
          />
        </div>
      </section>

      {/* 02 — Focus + image */}
      <section className="relative overflow-hidden bg-ink py-section">
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div
              className={cn(
                "lg:col-span-6",
                focusSide[area.slug] === "left" ? "lg:order-2" : "lg:order-1",
              )}
            >
              <SectionHeader

                tone="dark"
                title="Focus"
              />
              <ul className="rail mt-8 lg:mt-10 lg:block lg:border-t lg:border-bone/20">
                {area.focus.map((item, index) => (
                  <Reveal
                    as="li"
                    key={item}
                    delay={index * 0.04}
                    className="flex items-baseline gap-4 border-t border-bone/20 py-4 lg:border-b lg:border-t-0 lg:border-bone/10"
                  >
                    <span className="text-base leading-snug text-bone/75">
                      {item}
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>
            <div
              className={cn(
                "lg:col-span-6",
                focusSide[area.slug] === "left" ? "lg:order-1" : "lg:order-2",
              )}
            >
              <ImageReveal className="relative aspect-[4/5] w-full bg-ink-soft sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src={visual.src}
                  alt={visual.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Capabilities */}
      <section className="bg-paper py-section text-charcoal">
        <div className="shell">
          <SectionHeader

            tone="light"
            title="Capabilities"
          />
          <EditorialRows
            tone="light"
            className="mt-12 lg:mt-16"
            items={area.capabilities}
          />
        </div>
      </section>

      {/* 04 — Process */}
      <section className="relative overflow-hidden bg-mist py-section text-charcoal">
        <div className="shell relative">
          <SectionHeader

            tone="light"
            title="Process"
          />
          <ProcessTrack
            steps={area.process}
            tone="light"
            accent={accent}
            className="mt-12 lg:mt-16"
          />
        </div>
      </section>

      {/* 06 — Related projects */}
      <section className="relative overflow-hidden bg-ink-soft py-section">
        <div className="shell relative">
          <SectionHeader

            tone="dark"
            title="Related projects"
            intro="Fictional case studies that show how the work is framed."
            action={<TextLink href="/projects">All projects</TextLink>}
          />
          <div className="rail mt-10 lg:mt-12 lg:grid lg:grid-cols-2 lg:gap-14">
            {related.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                className={index === 1 ? "lg:mt-16" : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 07 — Documentation */}
      <section className="bg-paper py-section text-charcoal">
        <div className="shell">
          <SectionHeader

            tone="light"
            title="Documentation"
          />
          <DownloadBlock
            className="mt-10 lg:mt-14"
            tone="light"
            title={doc.title}
            description={doc.description}
            file={doc.file}
            fileLabel="Download PDF"
            meta={doc.meta}
            note="Illustrative document."
            secondary={{ label: "Resources library", href: "/resources" }}
          />
        </div>
      </section>
      <CTASection
        variant={ctaVariant}
        title={
          area.slug === "asset-development"
            ? "Planning a development?"
            : area.slug === "exploration"
              ? "Evaluating acreage?"
              : "Planning a campaign?"
        }
        body="Tell us where it stands and what the next decision has to support."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "All projects", href: "/projects" }}
      />
    </>
  );
}
