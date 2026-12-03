import Image from "next/image";
import type { BusinessArea, BusinessAreaSlug, Project } from "@/lib/types";
import { getProject } from "@/lib/data/projects";
import { equipment } from "@/lib/data/equipment";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { CTASection } from "@/components/ui/cta-section";
import { ImageReveal } from "@/components/motion/reveal";
import { ProjectCard } from "@/components/cards/project-card";
import { EquipmentCard } from "@/components/cards/equipment-card";
import { EditorialRows } from "@/components/corporate/editorial-rows";
import { areaBackdrop } from "@/lib/data/footage";

/** What the work is, in plain terms. */
const work: Record<BusinessAreaSlug, { title: string; description: string }[]> = {
  "asset-development": [
    { title: "Field development plans", description: "Wells, facilities and schedule for bringing a discovery into production." },
    { title: "Facilities and flowlines", description: "Surface plant, flowlines and utilities designed as one system." },
    { title: "Project coordination", description: "Contractors kept in step from fabrication to start-up." },
    { title: "Approvals", description: "The plans and permits Nigerian regulators require." },
    { title: "Operations readiness", description: "Crews, maintenance and procedures in place before first oil." },
  ],
  exploration: [
    { title: "Geological studies", description: "Basin, play and reservoir studies from well and core data." },
    { title: "Seismic interpretation", description: "Structures and reservoirs mapped from 2D and 3D seismic." },
    { title: "Prospect evaluation", description: "Volumes, chance of success and a ranking for each prospect." },
    { title: "Portfolio review", description: "Which blocks to keep, drill, farm out or sell." },
    { title: "Peer review", description: "An independent check before a well is committed." },
  ],
  "operation-and-maintenance": [
    { title: "Production operations", description: "Running wells, flowlines and plant day to day." },
    { title: "Planned maintenance", description: "Scheduled servicing of pumps, compressors, valves and generators." },
    { title: "Repairs and overhauls", description: "Breakdowns fixed and major equipment rebuilt." },
    { title: "Shutdowns and turnarounds", description: "Planned outages run to schedule." },
    { title: "Spares and stores", description: "The right parts on site before they are needed." },
  ],
  "oil-and-gas-services": [
    { title: "Field operations", description: "Crews and supervision for day-to-day production work." },
    { title: "Asset integrity", description: "Inspection, corrosion monitoring and repair of pipelines and plant." },
    { title: "Equipment and logistics", description: "Sourcing, delivery and installation of field equipment." },
    { title: "Site safety", description: "Permits, inspections and supervision on every job." },
  ],
};

const workImage: Record<BusinessAreaSlug, { src: string; alt: string }> = {
  "asset-development": {
    src: "/images/refinery-night.jpg",
    alt: "Process towers, pipework and steel structures of a plant lit at night.",
  },
  exploration: {
    src: "/images/core-samples.jpg",
    alt: "Rock core samples laid out on a rack for geological description.",
  },
  "operation-and-maintenance": {
    src: "/images/equipment-photo-pump.jpg",
    alt: "A centrifugal pump and motor on a skid.",
  },
  "oil-and-gas-services": {
    src: "/images/equipment-wellhead.jpg",
    alt: "Wellhead valves, flanges and flow-control equipment at a field location.",
  },
};

/** Catalogue categories each area works with. */
const areaEquipment: Record<BusinessAreaSlug, string[]> = {
  "asset-development": ["Rotating Equipment", "Power Generation", "Pipeline & Fittings"],
  exploration: [],
  "operation-and-maintenance": ["Rotating Equipment", "Power Generation", "Flow Control", "Instrumentation"],
  "oil-and-gas-services": ["Flow Control", "Drilling & Wellhead", "Pipeline & Fittings", "Instrumentation"],
};

export function BusinessAreaPage({ area }: { area: BusinessArea }) {
  const image = workImage[area.slug];
  const kit = equipment.filter((item) => areaEquipment[area.slug].includes(item.category)).slice(0, 4);
  const related = area.relatedProjects
    .map((slug) => getProject(slug))
    .filter((project): project is Project => Boolean(project));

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

      <section className="bg-paper py-section text-charcoal">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeader tone="light" title="The work" />
            <EditorialRows tone="light" className="mt-12 lg:mt-16" items={work[area.slug]} />
          </div>
          <ImageReveal className="relative hidden aspect-[4/5] w-full self-start bg-charcoal/5 lg:col-span-4 lg:col-start-9 lg:block">
            <Image src={image.src} alt={image.alt} fill sizes="34vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      {kit.length > 0 && (
        <section className="bg-ink py-section">
          <div className="shell">
            <SectionHeader
              tone="dark"
              title="Equipment"
              action={<TextLink href="/equipment">Full catalogue</TextLink>}
            />
            <div className="rail mt-10 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-6">
              {kit.map((product) => (
                <EquipmentCard key={product.slug} product={product} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="relative overflow-hidden bg-ink-soft py-section">
          <div className="shell relative">
            <SectionHeader tone="dark" title="Projects" action={<TextLink href="/projects">All projects</TextLink>} />
            <div className="rail mt-10 lg:mt-12 lg:grid lg:grid-cols-2 lg:gap-14">
              {related.map((project, index) => (
                <ProjectCard key={project.slug} project={project} className={index === 1 ? "lg:mt-16" : undefined} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        variant={area.slug === "exploration" ? "dark" : "flame"}
        title="Talk to us"
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Contact the office", href: "/contact" }}
      />
    </>
  );
}
