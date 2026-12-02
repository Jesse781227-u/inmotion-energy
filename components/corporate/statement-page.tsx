import type { ReactNode } from "react";
import { EditorialRows, type EditorialRow } from "@/components/corporate/editorial-rows";
import { CTASection } from "@/components/ui/cta-section";
import { DemoNotice } from "@/components/ui/demo-notice";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export type StatementSection = { title: string; intro?: string; items: EditorialRow[] };

/** A company page made of titled lists, alternating light and dark. */
export function StatementPage({
  title,
  intro,
  image,
  imageAlt,
  sections,
  notice,
  cta,
  children,
}: {
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  sections: StatementSection[];
  notice: string;
  cta: { title: string; body?: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } };
  children?: ReactNode;
}) {
  return (
    <>
      <PageHero
        size="lg"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: title }]}
        title={title}
        intro={intro}
        image={image}
        imageAlt={imageAlt}
      />
      {sections.map((section, index) => {
        const tone = index % 2 === 0 ? "light" : "dark";
        return (
          <section key={section.title} className={cn("py-section", tone === "light" ? "bg-paper text-charcoal" : "bg-ink")}>
            <div className="shell">
              <SectionHeader tone={tone} title={section.title} intro={section.intro} />
              <EditorialRows tone={tone} className="mt-12 lg:mt-16" items={section.items} />
              {index === sections.length - 1 && (
                <DemoNotice tone={tone} className="mt-8">
                  {notice}
                </DemoNotice>
              )}
            </div>
          </section>
        );
      })}
      {children}
      <CTASection {...cta} />
    </>
  );
}
