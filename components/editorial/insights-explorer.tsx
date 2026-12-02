"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Article, ArticleCategory } from "@/lib/types";
import { ArticleCard } from "@/components/cards/article-card";
import { cn } from "@/lib/utils";

const categories: readonly (ArticleCategory | "All")[] = [
  "All",
  "Industry Insight",
  "Asset Development",
  "Exploration",
  "Oilfield Services",
  "Equipment & Technology",
  "HSE",
];

const offsets = [
  "lg:mt-0",
  "lg:mt-14",
  "lg:mt-6",
  "lg:mt-10",
  "lg:mt-0",
  "lg:mt-16",
];

export function InsightsExplorer({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const deferredQuery = useDeferredValue(query);
  const term = deferredQuery.trim().toLowerCase();

  const results = useMemo(() => {
    return articles.filter((article) => {
      if (category !== "All" && article.category !== category) return false;
      if (!term) return true;

      return [article.title, article.excerpt, article.category].some((value) =>
        value.toLowerCase().includes(term),
      );
    });
  }, [articles, category, term]);

  const isFiltered = term.length > 0 || category !== "All";

  const reset = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="relative scroll-mt-24 overflow-hidden border-t border-bone/10 bg-ink-soft py-16 lg:py-24"
    >
      <div className="shell relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2
              id="archive-heading"
              className="display mt-5 text-display-sm text-bone"
            >
              All articles
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-bone/65">
              Search by title, subject or category.
            </p>
          </div>
          <div className="w-full lg:max-w-sm">
            <label
              htmlFor="insights-search"
              className="text-sm text-bone/60"
            >
              Search
            </label>
            <div className="relative mt-3">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-bone/60"
              />
              <input
                id="insights-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Title, subject or category"
                aria-controls="insights-results"
                className="field-base pl-7 pr-9 [&::-webkit-search-cancel-button]:appearance-none"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-0 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center text-bone/60 transition-colors hover:text-orange"
                >
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-5 border-t border-bone/15 pt-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  aria-controls="insights-results"
                  className={cn(
                    "border px-3 py-2 text-sm transition-colors",
                    active
                      ? "border-orange bg-orange text-ink"
                      : "border-bone/20 text-bone/60 hover:border-bone/50 hover:text-bone",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <p
            aria-live="polite"
            aria-atomic="true"
            className="shrink-0 text-sm text-bone/60"
          >
            {results.length} of{" "}
            {articles.length} articles
          </p>
        </div>
        <div id="insights-results">
          {results.length > 0 ? (
            <div className="rail mt-10 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
              {results.map((article, index) => (
                <div
                  key={article.slug}
                  className={cn("min-w-0", !isFiltered && offsets[index % offsets.length])}
                >
                  <ArticleCard article={article} priority={index < 3} />
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-12 border border-bone/15 bg-ink/40 px-6 py-16 text-center sm:px-10">
              <h3 className="display mt-6 text-display-sm text-bone">
                Nothing filed under{" "}
                
                  &ldquo;{query.trim() || category}&rdquo;
                
                .
              </h3>
              <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-bone/65">
                Try a broader term such as &ldquo;exploration&rdquo;,
                &ldquo;equipment&rdquo; or &ldquo;gas&rdquo;, or return to the
                full archive.
              </p>
              <button
                type="button"
                onClick={reset}
                className="rounded-full mt-8 inline-flex items-center gap-2 border border-bone/25 px-5 py-3.5 text-sm text-bone transition-colors hover:border-orange hover:text-orange"
              >
                Clear filters
                <X aria-hidden="true" className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
