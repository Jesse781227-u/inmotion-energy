import Image from "next/image";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/data/projects";
import { HorizontalScroll } from "@/components/motion/horizontal-scroll";
import { TextLink } from "@/components/ui/button";

export function FeaturedProjects() {
  return (
    <HorizontalScroll label="Projects" className="bg-ink" trackClassName="items-center gap-5 px-gutter pt-16 lg:gap-8">
      <div className="w-[62vw] shrink-0 sm:w-[40vw] lg:w-[26vw]">
        <h2 className="display text-display-lg text-bone">Projects</h2>
        <p className="mt-4 text-bone/75">Illustrative case studies.</p>
        <TextLink href="/projects" className="mt-6">
          All projects
        </TextLink>
      </div>
      {getFeaturedProjects().map((project) => (
        <Link
          key={project.slug}
          href={`/projects/${project.slug}`}
          className="group block w-[80vw] shrink-0 sm:w-[62vw] lg:w-[50vw]"
        >
          <div className="relative h-[52svh] overflow-hidden bg-ink-soft lg:h-[62svh]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 1024px) 80vw, 50vw"
              className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.03]"
            />
          </div>
          <h3 className="mt-5 font-display text-display-sm font-medium text-bone transition-colors group-hover:text-orange">
            {project.title}
          </h3>
        </Link>
      ))}
    </HorizontalScroll>
  );
}
