import type { Metadata } from "next";
import { resources } from "@/lib/data/resources";
import { PageHero } from "@/components/ui/page-hero";
import { DemoNotice } from "@/components/ui/demo-notice";
import { TextLink } from "@/components/ui/button";
import { CTASection } from "@/components/ui/cta-section";
import { DownloadDocument } from "@/components/editorial/download-button";

export const metadata: Metadata = {
  title: "Resources — documentation library",
  description:
    "An illustrative documentation library for the Inmotion Energy website concept: corporate, capability, technical, HSE and equipment documents, generated as demonstration PDFs.",
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    title: "Resources — documentation library",
    description:
      "Corporate profile, capability statement, HSE and technical documents. Illustrative demonstration files generated on demand.",
    url: "/resources",
    images: [
      {
        url: "/images/storage-tanks.jpg",
        width: 1200,
        height: 630,
        alt: "Industrial storage tanks at a processing facility.",
      },
    ],
  },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero

        size="lg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Resources" },
        ]}
        title="Resources"
        intro="Illustrative documents, ready to download."
      />
      <section className="relative overflow-clip bg-paper py-section text-charcoal">
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="display text-display-sm text-charcoal">Documents</h2>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  <TextLink href="/credits" tone="light">
                    Photography credits
                  </TextLink>
                  <TextLink href="/news" tone="light">
                    Newsroom
                  </TextLink>
                </div>
              </div>
            </aside>
            <div className="min-w-0 lg:col-span-8">
              <ol tabIndex={0} aria-label="Documents" className="rail lg:block">
                {resources.map((resource, index) => (
                  <li key={resource.slug} className="border-t border-charcoal/15 lg:border-b lg:border-t-0">
                    <article className="grid gap-6 py-8 md:grid-cols-12 md:items-start md:gap-4">
                      <div className="min-w-0 md:col-span-7">
                        <p className="text-sm text-crimson">
                          {resource.category}
                        </p>
                        <h3 className="mt-2 font-display text-[1.35rem] font-medium leading-[1.1] tracking-[-0.025em] text-charcoal">
                          {resource.title}
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-body">
                          {resource.description}
                        </p>
                      </div>
                      <div className="md:col-span-2">
                        <p className="mt-1 text-base text-charcoal/70">
                          {resource.updated}
                        </p>
                        <p className="mt-1 text-base text-charcoal/70">
                          PDF · {resource.fileSize}
                        </p>
                      </div>
                      <div className="md:col-span-3 md:justify-self-end">
                        <DownloadDocument resource={resource} />
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <DemoNotice tone="light" className="max-w-2xl">
                  Illustrative documents.
                </DemoNotice>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTASection
        variant="dark"
        title="Need another document?"
        body="Tell us what your procurement or prequalification process requires."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Ask a question", href: "/contact" }}
      />
    </>
  );
}
