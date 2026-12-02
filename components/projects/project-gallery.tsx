import Image from "next/image";
import type { Project } from "@/lib/types";
import { ImageReveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function ProjectGallery({ project }: { project: Project }) {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-[calc(84px+1.5rem)] border-b border-bone/10 bg-ink px-5 py-12 sm:px-8 lg:px-10 lg:py-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="gallery-heading" className="display mt-5 text-display-sm text-bone">
            Gallery
          </h2>
        </div>
      </div>
      <div className="mt-8 grid gap-8 sm:grid-cols-12 sm:gap-6">
        {project.gallery.map((image, galleryIndex) => (
          <figure
            key={image.src}
            className={cn(
              "sm:col-span-7",
              galleryIndex === 1 && "sm:col-span-4 sm:col-start-9 sm:mt-16",
            )}
          >
            <ImageReveal
              className={cn(
                "relative bg-ink-soft",
                galleryIndex === 1 ? "aspect-[4/5]" : "aspect-[16/11]",
              )}
              delay={galleryIndex * 0.12}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={
                  galleryIndex === 1
                    ? "(max-width: 640px) 100vw, 30vw"
                    : "(max-width: 640px) 100vw, 52vw"
                }
                className="object-cover"
              />
            </ImageReveal>
            <figcaption className="mt-3 flex items-start justify-between gap-4">
              <span className="max-w-xs text-sm leading-relaxed text-bone/65">
                {image.alt}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 max-w-xl text-sm leading-relaxed text-bone/60">
        Imagery is conceptual stock photography associated with the case study
        concept. It does not show an Inmotion Energy site, asset or project.
      </p>
    </section>
  );
}
