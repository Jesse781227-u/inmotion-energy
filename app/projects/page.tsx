import type { Metadata } from "next";
import { projects } from "@/lib/data/projects";
import { projectDisclosure } from "@/lib/data/company";
import { PageHero } from "@/components/ui/page-hero";
import { ProjectIndex } from "@/components/projects/project-index";
import { CTASection } from "@/components/ui/cta-section";
import { DemoNotice } from "@/components/ui/demo-notice";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "An illustrative portfolio of fictional oil and gas case studies across asset development, exploration, operation and maintenance, and oil & gas services — structured to show how Inmotion Energy frames, scopes and delivers projects.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Illustrative Portfolio",
    description:
      "Fictional case studies across asset development, exploration, operation and maintenance, and oil & gas services. Illustrative demonstration content, not completed Inmotion Energy work.",
    url: "/projects",
    images: [
      {
        url: "/images/project-asset.jpg",
        width: 1800,
        height: 1200,
        alt: "Industrial process infrastructure at night, representing an illustrative project concept.",
      },
    ],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero

        size="lg"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        title="Projects"
        intro="Illustrative case studies."
      />
      <ProjectIndex projects={projects} />
      <section className="bg-ink pb-section">
        <div className="shell">
          <DemoNotice>{projectDisclosure}</DemoNotice>
        </div>
      </section>
      <CTASection
        variant="flame"
        title="Have a real asset in view?"
        body="Tell us about the asset, basin or campaign you are planning."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Equipment quotation", href: "/equipment/quote" }}
      />
    </>
  );
}
