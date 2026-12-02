"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { EquipmentProduct } from "@/lib/types";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import { cn } from "@/lib/utils";

export function EquipmentCard({
  product,
  className,
  priority,
  compact = false,
  tone = "dark",
}: {
  product: EquipmentProduct;
  className?: string;
  priority?: boolean;
  compact?: boolean;
  tone?: "dark" | "light";
}) {
  const { addItem } = useEnquiry();
  const light = tone === "light";

  return (
    <article
      className={cn(
        "group relative border",
        light ? "border-charcoal/15 bg-white/45" : "border-bone/10 bg-ink-soft/40",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-paper">
        <Link href={`/equipment/${product.slug}`} aria-label={product.name}>
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.035]"
          />
        </Link>
        <button
          type="button"
          onClick={() => addItem(product)}
          aria-label={`Add ${product.name} to enquiry list`}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center border border-charcoal/20 bg-paper/90 text-charcoal backdrop-blur transition-all duration-300 hover:border-orange hover:bg-orange hover:text-ink"
        >
          <Plus aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p
            className={cn(
              "text-sm",
              light ? "text-crimson-deep" : "text-crimson-light",
            )}
          >
            {product.category}
          </p>
          <p
            className={cn(
              "text-sm",
              light ? "text-charcoal/60" : "text-bone/60",
            )}
          >
            {product.model}
          </p>
        </div>
        <Link href={`/equipment/${product.slug}`}>
          <h3
            className={cn(
              "mt-2 font-display text-[1.15rem] font-medium leading-tight tracking-[-0.025em] transition-colors group-hover:text-orange",
              light ? "text-charcoal" : "text-bone",
            )}
          >
            {product.name}
          </h3>
        </Link>
        {!compact && (
          <p
            className={cn(
              "mt-2 line-clamp-2 text-base leading-relaxed",
              light ? "text-charcoal/65" : "text-bone/60",
            )}
          >
            {product.summary}
          </p>
        )}
        <div
          className={cn(
            "mt-4 flex items-center justify-between border-t pt-3",
            light ? "border-charcoal/10" : "border-bone/10",
          )}
        >
          <p
            className={cn(
              "text-sm",
              light ? "text-charcoal/60" : "text-bone/60",
            )}
          >
            {product.manufacturer}
          </p>
          <Link
            href={`/equipment/${product.slug}`}
            aria-label={`View ${product.name}`}
            className={cn(
              "transition-colors hover:text-orange",
              light ? "text-charcoal/60" : "text-bone/65",
            )}
          >
          </Link>
        </div>
      </div>
    </article>
  );
}

