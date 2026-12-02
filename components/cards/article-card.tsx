import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/types";
import { formatShortDate, readingLabel, cn } from "@/lib/utils";

export function ArticleCard({
  article,
  variant = "default",
  className,
  priority,
}: {
  article: Article;
  variant?: "default" | "compact" | "feature";
  className?: string;
  priority?: boolean;
}) {
  if (variant === "feature") {
    return (
      <article className={cn("group relative", className)}>
        <Link href={`/insights/${article.slug}`} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="relative aspect-[16/10] overflow-hidden bg-ink-soft lg:col-span-7">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority={priority}
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </div>
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="flex items-center gap-3 text-sm text-bone/60">
              <span className="text-orange">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{formatShortDate(article.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{readingLabel(article.readingTime)}</span>
            </div>
            <h3 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-bone transition-colors group-hover:text-orange">
              {article.title}
            </h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-bone/65">
              {article.excerpt}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-bone/60">
              Read article
              
            </span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className={cn("group relative", className)}>
      <Link href={`/insights/${article.slug}`} className="block">
        <div
          className={cn(
            "relative overflow-hidden bg-ink-soft",
            variant === "compact" ? "aspect-[3/2]" : "aspect-[4/3]",
          )}
        >
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
        </div>
        <div className="pt-5">
          <div className="flex flex-wrap items-center gap-2 text-sm text-bone/60">
            <span className="text-orange">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{formatShortDate(article.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{readingLabel(article.readingTime)}</span>
          </div>
          <h3 className="mt-3 font-display text-[1.35rem] font-medium leading-[1.1] tracking-[-0.03em] text-bone transition-colors group-hover:text-orange">
            {article.title}
          </h3>
          {variant !== "compact" && (
            <p className="mt-2 line-clamp-2 text-base leading-relaxed text-bone/60">
              {article.excerpt}
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}
