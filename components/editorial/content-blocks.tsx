import type { ContentBlock } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Returns a stable heading list for the "In this note" navigation.
 * Ids are positional, matching the ids rendered by <ContentBlocks />.
 */
export function getContentHeadings(blocks: ContentBlock[]) {
  const headings: { id: string; text: string }[] = [];

  blocks.forEach((block) => {
    if (block.type === "heading") {
      headings.push({ id: `section-${headings.length + 1}`, text: block.text });
    }
  });

  return headings;
}

/**
 * Editorial renderer for ContentBlock[]. Designed for the light reading
 * surface (bone/paper) used by article and announcement detail pages.
 */
export function ContentBlocks({
  blocks,
  className,
  dropCap = true,
}: {
  blocks: ContentBlock[];
  className?: string;
  dropCap?: boolean;
}) {
  let headingCount = 0;
  let paragraphCount = 0;

  return (
    <div className={cn("min-w-0 text-charcoal", className)}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph": {
            paragraphCount += 1;
            const isLead = dropCap && paragraphCount === 1;

            return (
              <p
                key={`paragraph-${index}`}
                className={cn(
                  "text-[1.0625rem] leading-[1.85] text-body sm:text-[1.09rem]",
                  index > 0 && "mt-6",
                  isLead &&
                    "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[3.65rem] first-letter:font-semibold first-letter:leading-[0.74] first-letter:tracking-[-0.03em] first-letter:text-charcoal sm:first-letter:text-[4.4rem]",
                )}
              >
                {block.text}
              </p>
            );
          }

          case "heading": {
            headingCount += 1;

            return (
              <div
                key={`heading-${index}`}
                className={cn(
                  "border-t border-charcoal/15 pt-6",
                  headingCount === 1 && paragraphCount === 0 ? "mt-0" : "mt-14",
                )}
              >
                <h2
                  id={`section-${headingCount}`}
                  className="mt-3 scroll-mt-28 font-display text-[clamp(1.6rem,2.6vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-charcoal"
                >
                  {block.text}
                </h2>
              </div>
            );
          }

          case "quote": {
            return (
              <figure
                key={`quote-${index}`}
                className="my-12 border-l-2 border-orange pl-6 sm:pl-8"
              >
                <blockquote className="font-display font-medium tracking-[-0.02em] text-[clamp(1.55rem,2.7vw,2.15rem)] leading-[1.18] text-charcoal">
                  &ldquo;{block.text}&rdquo;
                </blockquote>
                {block.attribution && (
                  <figcaption className="mt-4 text-sm text-charcoal/60">
                    — {block.attribution}
                  </figcaption>
                )}
              </figure>
            );
          }

          case "list": {
            return (
              <ul key={`list-${index}`} className="mt-8 space-y-4">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-4 text-base leading-[1.75] text-body"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.68em] h-[5px] w-[5px] shrink-0 bg-orange"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          }

          case "callout": {
            return (
              <aside
                key={`callout-${index}`}
                className="my-12 border border-charcoal/15 bg-charcoal/[0.035] p-6 sm:p-8"
              >
                <p className="flex items-center gap-2.5 text-sm text-crimson">
                  
                  {block.title}
                </p>
                <p className="mt-4 text-base leading-[1.8] text-body">
                  {block.text}
                </p>
              </aside>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
