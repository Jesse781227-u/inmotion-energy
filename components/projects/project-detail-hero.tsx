import Image from "next/image";
import type { Project } from "@/lib/types";
import { Breadcrumb } from "@/components/ui/page-hero";
import { ProjectDisclosureBanner } from "@/components/projects/project-disclosure-banner";

export function ProjectDetailHero({
  project,
}: {
  project: Project;
}) {
  
  return (
    <section aria-labelledby="project-title" className="relative overflow-hidden bg-ink">
      <div className="shell relative pb-12 pt-[calc(84px+clamp(2.75rem,5vw,4.5rem))] lg:pb-16">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Projects", href: "/projects" },
            { label: project.title },
          ]}
        />
        <h1
          id="project-title"
          className="display mt-6 max-w-5xl text-display-lg text-bone"
        >
          {project.title}
        </h1>
        <ProjectDisclosureBanner className="mt-8 lg:mt-10" />
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[1.02rem] leading-relaxed text-bone/60 sm:text-[1.08rem]">
              {project.overview}
            </p>
          </div>
          <p className="text-bone/75 lg:col-span-4 lg:col-start-9 lg:text-right">{project.location}</p>
        </div>
      </div>
      <div className="relative h-[48svh] min-h-[20rem] w-full overflow-hidden border-t border-bone/10 sm:h-[62svh]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
      </div>
    </section>
  );
}
