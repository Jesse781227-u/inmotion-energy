import { DemoNotice } from "@/components/ui/demo-notice";
import { PageHero } from "@/components/ui/page-hero";

export type PolicySection = { title: string; body: string[] };

export function PolicyPage({
  title,
  intro,
  sections,
  notice,
}: {
  title: string;
  intro: string;
  sections: PolicySection[];
  notice: string;
}) {
  return (
    <>
      <PageHero breadcrumb={[{ label: "Home", href: "/" }, { label: title }]} title={title} intro={intro} />
      <section className="bg-paper py-section text-charcoal">
        <div className="shell">
          {sections.map((section) => (
            <div key={section.title} className="grid gap-4 border-t border-charcoal/15 py-9 lg:grid-cols-12 lg:gap-10">
              <h2 className="font-display text-display-sm font-medium lg:col-span-4">{section.title}</h2>
              <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-body lg:col-span-7 lg:col-start-6">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
          <DemoNotice tone="light" className="mt-4">
            {notice}
          </DemoNotice>
        </div>
      </section>
    </>
  );
}
