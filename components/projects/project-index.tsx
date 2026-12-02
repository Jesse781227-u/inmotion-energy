"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Project } from "@/lib/types";
import { projectCategories } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

type Filter = (typeof projectCategories)[number];
type SortMode = "curated" | "title";

const ease = [0.16, 1, 0.3, 1] as const;

const restLayout = [
  "lg:col-span-7",
  "lg:col-span-4 lg:col-start-9 lg:mt-20",
  "lg:col-span-5 lg:col-start-2",
  "lg:col-span-6 lg:col-start-7 lg:mt-16",
  "lg:col-span-5 lg:col-start-2 lg:mt-6",
  "lg:col-span-4 lg:col-start-9",
];

function LeadStudy({ project }: { project: Project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease }}
      className="group relative mt-10 lg:mt-14"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10"
      >
        <div className="lg:col-span-7">
          <div className=" relative aspect-[16/10] overflow-hidden bg-ink-soft sm:aspect-[16/9]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <span className="absolute bottom-4 left-4 text-sm text-bone/85">
              {project.location}
            </span>
          </div>
        </div>
        <div className="lg:col-span-5 lg:pb-2">
          <div className="flex flex-wrap items-center gap-2 text-sm text-bone/65">
            <span className="text-orange">{project.category}</span>
          </div>
          <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-bone transition-colors duration-500 group-hover:text-orange">
            {project.title}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-bone/65">
            {project.summary}
          </p>
          <span className="mt-7 inline-flex items-center gap-2 text-sm text-bone/65 transition-colors group-hover:text-orange">
            View case study
            
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

function IndexCard({
  project,
  delay,
  portrait,
  className,
}: {
  project: Project;
  delay: number;
  portrait?: boolean;
  className?: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease }}
      className={cn("group relative", className)}
    >
      <Link href={`/projects/${project.slug}`} className="block">
        <div
          className={cn(
            "relative overflow-hidden bg-ink-soft",
            portrait ? "aspect-[4/3] lg:aspect-[4/5]" : "aspect-[4/3]",
          )}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 38vw"
            className="object-cover transition-transform duration-[1.5s] ease-expo group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
          <span className="absolute bottom-3.5 left-4 text-sm text-bone/85">
            {project.location}
          </span>
        </div>
        <div className="mt-5 border-b border-bone/15 pb-5">
          <div className="flex flex-wrap items-center gap-2 text-sm text-bone/60">
            <span className="text-orange">{project.category}</span>
            </div>
          <h3 className="mt-2.5 font-display text-[clamp(1.4rem,2.1vw,1.95rem)] font-medium leading-[1.06] tracking-[-0.035em] text-bone transition-colors duration-500 group-hover:text-orange">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 max-w-md text-base leading-relaxed text-bone/65">
            {project.summary}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm text-bone/65 transition-colors group-hover:text-orange">
            View study
            
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("All");
  const [sort, setSort] = useState<SortMode>("curated");

  const countFor = (category: Filter) =>
    category === "All"
      ? projects.length
      : projects.filter((project) => project.category === category).length;

  const visible = useMemo(() => {
    const filtered =
      active === "All"
        ? projects
        : projects.filter((project) => project.category === active);

    return sort === "title"
      ? [...filtered].sort((a, b) => a.title.localeCompare(b.title))
      : filtered;
  }, [active, projects, sort]);

  const lead = visible[0];
  const rest = visible.slice(1);

  return (
    <section
      id="project-index"
      aria-labelledby="project-index-heading"
      className="relative overflow-hidden bg-ink pb-section pt-16 lg:pt-20"
    >
      <div className="shell relative">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-bone/15 pb-6">
          <div>
            <h2
              id="project-index-heading"
              className="display mt-4 text-[clamp(1.75rem,3.2vw,2.9rem)] text-bone"
            >
              All case studies
            </h2>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-5 border-b border-bone/15 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-x-7 gap-y-3"
          >
            {projectCategories.map((category) => {
              const selected = active === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  aria-controls="project-results"
                  onClick={() => setActive(category)}
                  className={cn(
                    "group relative flex items-baseline gap-2 pb-2 pt-1 text-sm transition-colors duration-300",
                    selected ? "text-bone" : "text-bone/65 hover:text-bone/90",
                  )}
                >
                  <span>{category}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 bottom-0 h-px origin-left bg-orange transition-transform duration-500 ease-expo",
                      selected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p
              aria-live="polite"
              className="text-sm text-bone/60"
            >
              {visible.length} of {projects.length}
            </p>
            <div className="flex items-center gap-3">
              <div
                role="group"
                aria-label="Sort projects"
                className="flex border border-bone/15"
              >
                {(["curated", "title"] as const).map((mode) => {
                  const selected = sort === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSort(mode)}
                      className={cn(
                        "px-3 py-2 text-sm transition-colors duration-300",
                        selected
                          ? "bg-bone text-ink"
                          : "text-bone/65 hover:text-bone",
                      )}
                    >
                      {mode === "curated" ? "Curated" : "A–Z"}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <div id="project-results" key={`${active}-${sort}`}>
          {lead ? (
            <>
              <LeadStudy project={lead} />

              {rest.length > 0 && (
                <div className="rail mt-12 lg:mt-24 lg:grid lg:grid-cols-12 lg:gap-x-10 lg:gap-y-20">
                  {rest.map((project, index) => (
                    <IndexCard
                      key={project.slug}
                      project={project}
                      delay={0.04 + index * 0.045}
                      portrait={index === 1 || index === 4}
                      className={cn(
                        rest.length === 1
                          ? "lg:col-span-5 lg:col-start-8 lg:mt-16"
                          : restLayout[index % restLayout.length],
                      )}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="border border-bone/15 px-6 py-16 text-center">
              <p className="font-display text-[1.6rem] font-medium tracking-[-0.03em] text-bone">
                No studies in this category.
              </p>
              <button
                type="button"
                onClick={() => setActive("All")}
                className="mt-4 text-sm text-orange underline-offset-4 hover:underline"
              >
                Reset filter
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
