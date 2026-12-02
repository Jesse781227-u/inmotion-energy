"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Download, Plus } from "lucide-react";
import type { EquipmentProduct } from "@/lib/types";
import { useEnquiry } from "@/components/providers/enquiry-provider";
import { downloadDatasheet } from "@/lib/download-document";

export function ProductActions({ product }: { product: EquipmentProduct }) {
  const { addItem } = useEnquiry();
  const [quantity, setQuantity] = useState("1");
  const [added, setAdded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const add = () => {
    addItem(product, quantity || "1");
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2400);
  };

  const download = async () => {
    setDownloading(true);
    try {
      await downloadDatasheet(product);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">
        <label className="block">
          <span className="block text-sm text-bone/60">
            Quantity / requirement
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            aria-label="Quantity or estimated requirement"
            className="mt-2 w-24 border border-bone/20 bg-transparent px-3 py-3 text-base text-bone focus:border-orange focus:outline-none"
          />
        </label>
        <button
          type="button"
          onClick={add}
          className="rounded-full group inline-flex items-center gap-3 bg-orange px-5 py-3.5 text-sm text-ink transition-colors hover:bg-bone"
        >
          {added ? (
            <Check aria-hidden="true" className="h-3.5 w-3.5" />
          ) : (
            <Plus aria-hidden="true" className="h-3.5 w-3.5" />
          )}
          {added ? "Added to enquiry" : "Add to enquiry"}
        </button>
        <Link
          href="/equipment/quote"
          onClick={() => addItem(product, quantity || "1")}
          className="rounded-full inline-flex items-center gap-2 border border-bone/25 px-5 py-3.5 text-sm text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink"
        >
          Request quotation
        </Link>
      </div>
      <div className="mt-5">
        <button
          type="button"
          onClick={download}
          disabled={downloading}
          className="inline-flex items-center gap-2 text-sm text-bone/65 transition-colors hover:text-orange disabled:opacity-50"
        >
          <Download aria-hidden="true" className="h-3.5 w-3.5" />
          {downloading ? "Generating datasheet…" : "Download illustrative datasheet (PDF)"}
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {added ? `${product.name} added to the enquiry list` : ""}
      </p>
    </div>
  );
}
