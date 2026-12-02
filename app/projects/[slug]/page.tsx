import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/data/projects";
import { ProjectDetailHero } from "@/components/projects/project-detail-hero";
import { ProjectSidebar } from "@/components/projects/project-sidebar";
import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectCard } from "@/components/cards/project-card";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeader } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";
import { CTASection } from "@/components/ui/cta-section";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project not found",
      description:
        "The illustrative project you are looking for is not part of this demonstration portfolio.",
    };
  }

  const description = `${project.summary} Illustrative demonstration project — not verified Inmotion Energy work.`;

  return {
    title: project.title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — Illustrative project`,
      description,
      url: `/projects/${project.slug}`,
      images: [
        {
          url: project.image,
          width: 1800,
          height: 1200,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Illustrative project`,
      description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();
  const sameCategory = projects.filter(
    (item) => item.slug !== project.slug && item.category === project.category,
  );
  const otherCategories = projects.filter(
    (item) => item.slug !== project.slug && item.category !== project.category,
  );
  const related = [...sameCategory, ...otherCategories].slice(0, 3);

  return (
    <>
      <ProjectDetailHero
        project={project}
      />
      <section aria-label={`${project.title} case study`} className="relative bg-ink">
        <div className="shell pb-section pt-10 lg:pt-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <ProjectSidebar project={project} />
            </div>
            <div className="lg:col-span-9">
              <ProjectCaseStudy project={project} />
              <ProjectGallery project={project} />
            </div>
          </div>
        </div>
      </section>
      <section
        aria-label="Related projects"
        className="relative overflow-hidden border-t border-bone/10 bg-ink py-section"
      >
        <div className="shell relative">
          <SectionHeader

            title="Related case studies"
            action={<TextLink href="/projects">All projects</TextLink>}
          />
          <div className="rail mt-10 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-10">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06}>
                <ProjectCard project={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        variant="flame"
        title="Planning a similar scope?"
        body="Tell us about the asset, the basin, the campaign or the equipment you need."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Back to all projects", href: "/projects" }}
      />
    </>
  );
}
