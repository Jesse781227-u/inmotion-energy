import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type EditorialRow = { title: string; description: string };

export function EditorialRows({
  items,
  tone = "light",
  className,
}: {
  items: EditorialRow[];
  tone?: "dark" | "light";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ul tabIndex={0} aria-label="Swipe for more" className={cn("rail lg:block", className)}>
      {items.map((item) => (
        <li
          key={item.title}
          className={cn("border-t", dark ? "border-bone/15" : "border-charcoal/15")}
        >
          <Reveal className="grid gap-3 pt-5 lg:grid-cols-12 lg:gap-10 lg:py-8">
            <h3
              className={cn(
                "font-display text-display-sm font-medium lg:col-span-6",
                dark ? "text-bone" : "text-charcoal",
              )}
            >
              {item.title}
            </h3>
            <p
              className={cn(
                "max-w-xl text-lg leading-relaxed lg:col-span-5 lg:col-start-8",
                dark ? "text-bone/70" : "text-body",
              )}
            >
              {item.description}
            </p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
