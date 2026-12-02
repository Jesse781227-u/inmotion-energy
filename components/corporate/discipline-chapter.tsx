import Image from "next/image";
import type { BusinessArea } from "@/lib/types";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { ImageReveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { areaAccent, accentRule } from "@/components/corporate/accent";

/**
 * A full-width business-area chapter for the capability overview page.
 * Image and text swap sides; the palette alternates between bone and ink.
 */
export function DisciplineChapter({
  area,
  imageAlt,
  imageSide = "right",
  tone = "light",
}: {
  area: BusinessArea;
  imageAlt: string;
  imageSide?: "left" | "right";
  tone?: "dark" | "light";
}) {
  const accent = areaAccent[area.slug];
    const dark = tone === "dark";

  return (
    <section
      id={area.slug}
      aria-labelledby={`${area.slug}-heading`}
      className={cn(
        "relative overflow-hidden",
        dark ? "bg-ink text-bone" : "bg-paper text-charcoal",
      )}
    >
      {dark && (
        <>
        </>
      )}

      <div className="relative grid lg:grid-cols-2">
        <div
          className={cn(
            "relative order-1 min-h-[19rem] sm:min-h-[26rem] lg:min-h-[46rem]",
            imageSide === "right" ? "lg:order-2" : "lg:order-1",
          )}
        >
          <ImageReveal className="absolute inset-0">
            <Image
              src={area.image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </ImageReveal>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-ink/20" />
          </div>
        <div
          className={cn(
            "order-2 flex items-center px-gutter py-14 sm:py-20 lg:py-24 lg:px-16 xl:px-24",
            imageSide === "right" ? "lg:order-1" : "lg:order-2",
          )}
        >
          <div className="w-full max-w-xl">
            <h2
              id={`${area.slug}-heading`}
              className={cn(
                "display mt-6 text-[clamp(2.4rem,4.6vw,4.6rem)]",
                dark ? "text-bone" : "text-charcoal",
              )}
            >
              {area.title}
              
            </h2>
            <p
              className={cn(
                "mt-5 text-xl leading-snug",
                dark ? "text-bone/80" : "text-charcoal/80",
              )}
            >
              {area.strapline}
            </p>
            <p
              className={cn(
                "mt-6 hidden max-w-lg text-base leading-relaxed lg:block",
                dark ? "text-bone/60" : "text-body",
              )}
            >
              {area.summary}
            </p>
            <div className="mt-9 hidden items-center justify-between gap-4 lg:flex">
              <span aria-hidden="true" className={cn("h-px flex-1 max-w-[6rem]", accentRule[accent][tone])} />
            </div>
            <ul
              className={cn(
                "mt-4 hidden border-t lg:block",
                dark ? "border-bone/15" : "border-charcoal/20",
              )}
            >
              {area.focus.slice(0, 4).map((item, index) => (
                <li
                  key={item}
                  className={cn(
                    "flex items-baseline gap-4 border-b py-3.5",
                    dark ? "border-bone/10" : "border-charcoal/10",
                  )}
                >
                  <span
                    className={cn(
                      "text-base leading-snug",
                      dark ? "text-bone/75" : "text-charcoal/80",
                    )}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <ButtonLink
                href={`/what-we-do/${area.slug}`}
                variant={dark ? "primary" : "light"}
                size="lg"
              >
                {area.shortTitle}
              </ButtonLink>
              <TextLink href="/projects" tone={dark ? "dark" : "light"}>
                Related projects
              </TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
