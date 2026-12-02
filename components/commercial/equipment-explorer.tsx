"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { equipment, equipmentCategories } from "@/lib/data/equipment";
import { EquipmentCard } from "@/components/cards/equipment-card";
import { cn } from "@/lib/utils";

type Sort = "featured" | "name-asc" | "name-desc" | "category";

export function EquipmentExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [sort, setSort] = useState<Sort>("featured");
  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    equipment.forEach((item) => map.set(item.category, (map.get(item.category) ?? 0) + 1));
    return map;
  }, []);

  const results = useMemo(() => {
    const search = deferredQuery.trim().toLowerCase();
    const filtered = equipment.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesSearch =
        search.length === 0 ||
        [item.name, item.category, item.manufacturer, item.model, item.summary]
          .join(" ")
          .toLowerCase()
          .includes(search);
      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      if (sort === "name-desc") return b.name.localeCompare(a.name);
      if (sort === "category") return a.category.localeCompare(b.category);
      return Number(b.featured) - Number(a.featured);
    });
  }, [category, deferredQuery, sort]);

  const clear = () => {
    setQuery("");
    setCategory("All");
    setSort("featured");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <aside className="lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm text-charcoal/60">
              <SlidersHorizontal aria-hidden="true" className="h-3 w-3" />
              Refine catalogue
            </p>
            <button
              type="button"
              onClick={clear}
              className="text-sm text-crimson transition-opacity hover:opacity-70"
            >
              Reset
            </button>
          </div>
          <div className="mt-5 hidden border-t border-charcoal/15 lg:block">
            {equipmentCategories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={cn(
                    "group flex w-full items-center justify-between gap-3 border-b border-charcoal/10 py-3 text-left transition-colors",
                    active ? "text-charcoal" : "text-charcoal/65 hover:text-charcoal",
                  )}
                >
                  <span className="flex items-center gap-2 text-base">
                    
                    {item}
                  </span>
                  <span className="text-sm text-charcoal/60">
                    {item === "All" ? equipment.length : counts.get(item) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 lg:hidden">
            {equipmentCategories.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={active}
                  className={cn(
                    "shrink-0 border px-3 py-2 text-sm transition-colors",
                    active
                      ? "border-crimson bg-crimson text-bone"
                      : "border-charcoal/20 text-charcoal/65",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </aside>
      <div className="min-w-0 lg:col-span-9">
        <div className="flex flex-col gap-5 border-b border-charcoal/15 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-md">
            <label
              htmlFor="equipment-search"
              className="text-sm text-charcoal/60"
            >
              Search equipment
            </label>
            <div className="mt-2 flex items-center gap-3 border-b border-charcoal/25 pb-2 focus-within:border-crimson">
              <Search aria-hidden="true" className="h-4 w-4 text-charcoal/60" />
              <input
                id="equipment-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Valve, pump, wellhead, model…"
                className="w-full border-0 bg-transparent p-0 text-base text-charcoal outline-none placeholder:text-charcoal/60 focus:ring-0"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-charcoal/60 hover:text-crimson"
                >
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <p className="whitespace-nowrap text-sm text-charcoal/60">
              {results.length} of {equipment.length} items
            </p>
            <label className="flex items-center gap-2">
              <span className="sr-only">Sort equipment</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
                className="border border-charcoal/20 bg-paper px-2.5 py-2 text-sm text-charcoal/60 focus:border-crimson focus:outline-none"
              >
                <option value="featured">Featured first</option>
                <option value="name-asc">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
                <option value="category">Category</option>
              </select>
            </label>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="rail mt-8 lg:grid lg:grid-cols-2 lg:gap-5 xl:grid-cols-3">
            {results.map((product, index) => (
              <EquipmentCard
                key={product.slug}
                product={product}
                tone="light"
                priority={index < 3}
              />
            ))}
          </div>
        ) : (
          <div className="mt-16 flex flex-col items-start gap-4 border border-dashed border-charcoal/25 p-8">
            <p className="font-display text-xl tracking-[-0.03em] text-charcoal">
              No equipment matches that search.
            </p>
            <p className="max-w-sm text-base leading-relaxed text-charcoal/65">
              Try a broader term or reset the filters. If the requirement is
              specialised, the team can still respond to a quotation enquiry.
            </p>
            <button
              type="button"
              onClick={clear}
              className="rounded-full border border-charcoal/25 px-4 py-3 text-sm text-charcoal transition-colors hover:border-crimson hover:text-crimson"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
