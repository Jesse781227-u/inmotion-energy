import Link from "next/link";
import type { Project } from "@/lib/types";
import { businessAreas } from "@/lib/data/services";
import { DemoNotice } from "@/components/ui/demo-notice";
import { Tag } from "@/components/ui/section";
import { TextLink } from "@/components/ui/button";

export function ProjectCaseStudy({ project }: { project: Project }) {
  const area = businessAreas.find((item) => item.title === project.category);

  return (
    <div>
      <section
        id="scope"
        aria-labelledby="scope-heading"
        className="theme-light scroll-mt-[calc(84px+1.5rem)] px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="scope-heading"
              className="display mt-5 text-display-sm text-charcoal"
            >
              Scope of work
            </h2>
          </div>
        </div>
        <ol className="mt-9 border-t border-charcoal/15">
          {project.scope.map((item, index) => (
            <li
              key={item}
              className="border-b border-charcoal/10 py-4"
            >
              <span className="text-base leading-relaxed text-body">{item}</span>
            </li>
          ))}
        </ol>
      </section>
      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative scroll-mt-[calc(84px+1.5rem)] overflow-hidden border-y border-bone/10 bg-ink-soft px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
      >
        <div className="relative">
          <h2
            id="services-heading"
            className="display mt-5 text-display-sm text-bone"
          >
            Services
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <ul className="mt-4 space-y-2">
                {project.services.map((service) => (
                  <li key={service}>
                    <Tag>{service}</Tag>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {area && (
                <Link
                  href={`/what-we-do/${area.slug}`}
                  className="group block border border-bone/15 p-5 transition-colors duration-500 hover:border-orange/60 hover:bg-orange/[0.04]"
                >
                  <span className="mt-3 flex items-start justify-between gap-4 font-display text-[1.35rem] font-medium leading-tight tracking-[-0.03em] text-bone">
                    {area.title}
                    
                  </span>
                  <span className="mt-2 block text-base leading-relaxed text-bone/65">
                    {area.summary}
                  </span>
                </Link>
              )}

              <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink href="/what-we-do">All business areas</TextLink>
                <TextLink href="/consultation">Discuss a scope</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="outcomes"
        aria-labelledby="outcomes-heading"
        className="theme-light scroll-mt-[calc(84px+1.5rem)] px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="outcomes-heading"
              className="display mt-5 text-display-sm text-charcoal"
            >
              Outcomes
            </h2>
          </div>
        </div>
        <ol className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {project.outcomes.map((outcome, index) => (
            <li
              key={outcome}
              className="border-t border-charcoal/15 py-5"
            >
              <p className="mt-2 text-base leading-relaxed text-body">
                {outcome}
              </p>
            </li>
          ))}
        </ol>
        <DemoNotice tone="light" className="mt-8">
          Illustrative outcomes. Nothing described here was delivered for a client or
          represents verified performance, savings or production.
        </DemoNotice>
      </section>
    </div>
  );
}

