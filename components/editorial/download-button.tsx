"use client";

import { useState } from "react";
import { Check, Download, Loader2 } from "lucide-react";
import type { ResourceDocument } from "@/lib/types";
import { downloadResource } from "@/lib/download-document";
import { cn } from "@/lib/utils";

type DownloadState = "idle" | "working" | "done" | "error";

/**
 * Generates a text-based demonstration PDF in the browser through the shared
 * `@/lib/download-document` helper. The file is clearly a demo document; no
 * PDF is served from /public and no dead .pdf paths are linked.
 */
export function DownloadDocument({ resource }: { resource: ResourceDocument }) {
  const [state, setState] = useState<DownloadState>("idle");
  const [message, setMessage] = useState("");

  const handleDownload = async () => {
    if (state === "working") return;

    setState("working");
    setMessage("");

    try {
      await downloadResource(resource);
      setState("done");
      setMessage(
        "Demo PDF generated in this browser. Illustrative document — not an official company record.",
      );
    } catch {
      setState("error");
      setMessage(
        "The demo document could not be generated in this browser. All files are illustrative.",
      );
    }
  };

  const label =
    state === "working"
      ? "Preparing document"
      : state === "done"
        ? "Download again"
        : "Download PDF";

  return (
    <div className="w-full sm:w-auto">
      <button
        type="button"
        onClick={handleDownload}
        disabled={state === "working"}
        aria-busy={state === "working"}
        aria-describedby={`${resource.slug}-download-note`}
        className={cn(
          "group/download inline-flex w-full items-center justify-center gap-3 border border-charcoal/30 px-5 py-3.5 text-sm leading-none text-charcoal transition-all duration-500 ease-expo hover:border-crimson hover:bg-crimson hover:text-bone disabled:cursor-wait disabled:border-charcoal/20 disabled:text-charcoal/60 sm:w-auto",
          state === "done" && "border-crimson/50 text-crimson",
        )}
      >
        <span>{label}</span>
        <span className="sr-only"> — {resource.title} (demo document)</span>
        {state === "working" ? (
          <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin" />
        ) : state === "done" ? (
          <Check aria-hidden="true" className="h-3.5 w-3.5" />
        ) : (
          <Download
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-500 group-hover/download:translate-y-0.5"
          />
        )}
      </button>
      <p
        id={`${resource.slug}-download-note`}
        role="status"
        aria-live="polite"
        className={cn(
          "mt-2 max-w-[16rem] text-sm leading-relaxed",
          state === "error" ? "text-crimson" : "text-charcoal/60",
        )}
      >
        {message || "Generated demo document."}
      </p>
    </div>
  );
}
