import { FileText } from "lucide-react";
import { DemoNotice } from "@/components/ui/demo-notice";
import { TextLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Download block for corporate and area documentation.
 * The file path is shown plainly so the demonstration nature of the document
 * is never hidden behind a button.
 */
export function DownloadBlock({
  title,
  description,
  file,
  fileLabel = "Download PDF",
  meta,
  note,
  tone = "light",
  secondary,
  className,
}: {
  title: string;
  description: string;
  file: string;
  fileLabel?: string;
  meta: string[];
  note: string;
  tone?: "dark" | "light";
  secondary?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border",
        tone === "dark" ? "border-bone/20" : "border-charcoal/20",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 sm:px-8",
          tone === "dark" ? "border-bone/10" : "border-charcoal/10",
        )}
      >
        <span
          className={cn(
            "flex items-center gap-2 text-sm",
            tone === "dark" ? "text-bone/65" : "text-charcoal/65",
          )}
        >
          <FileText aria-hidden="true" className="h-3 w-3" />
          Document
        </span>
        <span
          className={cn(
            "text-sm",
            tone === "dark" ? "text-bone/60" : "text-charcoal/60",
          )}
        >
          {meta.join(" · ")}
        </span>
      </div>
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h3
            className={cn(
              "font-display text-[1.5rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[1.9rem]",
              tone === "dark" ? "text-bone" : "text-charcoal",
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "mt-4 max-w-xl text-base leading-relaxed",
              tone === "dark" ? "text-bone/60" : "text-body",
            )}
          >
            {description}
          </p>
        </div>
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:col-start-9 lg:items-end">
          <a
            href={file}
            download
            className={cn(
              "group/btn inline-flex select-none items-center justify-center gap-3 border px-5 py-3.5 text-sm leading-none transition-all duration-500 ease-expo",
              tone === "dark"
                ? "border-orange bg-orange text-ink hover:border-bone hover:bg-bone"
                : "border-charcoal bg-charcoal text-bone hover:border-crimson-deep hover:bg-crimson-deep",
            )}
          >
            <span>{fileLabel}</span>
          </a>

          {secondary && (
            <TextLink href={secondary.href} tone={tone}>
              {secondary.label}
            </TextLink>
          )}

          <p
            className={cn(
              "max-w-full break-all text-sm",
              tone === "dark" ? "text-bone/60" : "text-charcoal/60",
            )}
          >
            {file}
          </p>
        </div>
      </div>
      <div
        className={cn(
          "border-t px-5 py-5 sm:px-8",
          tone === "dark" ? "border-bone/10" : "border-charcoal/10",
        )}
      >
        <DemoNotice tone={tone}>{note}</DemoNotice>
      </div>
    </div>
  );
}
