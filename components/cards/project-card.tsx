import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
  imageClassName,
  priority,
}: {
  project: Project;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  return (
    <article className={cn("group relative", className)}>
      <Link href={`/projects/${project.slug}`} className="block">
        <div
          className={cn(
            "relative aspect-[4/3] overflow-hidden bg-ink-soft",
            imageClassName,
          )}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <span className="absolute bottom-4 left-4 text-sm text-bone/85">
            {project.location}
          </span>
        </div>
        <div className="flex items-start justify-between gap-6 border-b border-bone/15 py-5">
          <div>
            <p className="text-sm text-orange">
              {project.category}
            </p>
            <h3 className="mt-2 max-w-md font-display text-[1.5rem] font-medium leading-[1.08] tracking-[-0.035em] text-bone transition-colors group-hover:text-orange sm:text-[1.75rem]">
              {project.title}
            </h3>
            <p className="mt-2 max-w-md text-base leading-relaxed text-bone/60">
              {project.summary}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
