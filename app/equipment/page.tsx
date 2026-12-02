import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { EquipmentExplorer } from "@/components/commercial/equipment-explorer";
import { CTASection } from "@/components/ui/cta-section";
import { DemoNotice } from "@/components/ui/demo-notice";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Equipment Catalogue",
  description:
    "Search a demonstration catalogue of oilfield equipment, review technical specifications and request an illustrative quotation.",
  alternates: { canonical: "/equipment" },
};

const steps = [
  {
    index: "01",
    title: "Select",
    body: "Search or filter the catalogue and add one or more items to the enquiry list.",
  },
  {
    index: "02",
    title: "Specify",
    body: "Provide quantity, delivery location and any technical or commercial requirements.",
  },
  {
    index: "03",
    title: "Enquire",
    body: "Submit the demonstration quotation form. The enquiry is captured locally for review.",
  },
];

export default function EquipmentPage() {
  return (
    <>
      <PageHero

        title="Equipment"
        intro="Choose what you need and request a quotation."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Equipment" },
        ]}
      />
      <section className="relative overflow-hidden bg-paper py-section text-charcoal">
        <div className="shell relative">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-charcoal/15 pb-6">
            <div>
              <h2 className="display mt-4 text-[clamp(2rem,3.4vw,3.2rem)] text-charcoal">
                Catalogue
              </h2>
            </div>
            <DemoNotice tone="light" className="max-w-md">
              Products, manufacturers and specifications are fictional.
            </DemoNotice>
          </div>
          <div className="mt-10">
            <EquipmentExplorer />
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-ink py-section">
        <div className="shell relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="display mt-4 max-w-xl text-display-sm text-bone">
                How to request a quotation
              </h2>
            </div>
            <Link
              href="/equipment/quote"
              className="group inline-flex items-center gap-2 text-sm text-orange"
            >
              Start an enquiry
              
            </Link>
          </div>
          <div className="rail mt-8 lg:mt-10 lg:grid lg:grid-cols-3 lg:border-t lg:border-bone/15">
            {steps.map((step, index) => (
              <Reveal
                key={step.index}
                delay={index * 0.06}
                className="border-t border-bone/15 pt-2 lg:border-r lg:border-t-0 lg:px-7 lg:py-7 lg:first:pl-0"
              >
                <h3 className="mt-4 font-display text-[1.4rem] font-medium tracking-[-0.03em] text-bone">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-base leading-relaxed text-bone/60">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Need a different specification?"
        body="Send us the requirement, the duty point or the standard."
        primary={{ label: "Request a quotation", href: "/equipment/quote" }}
        secondary={{ label: "Speak to the team", href: "/consultation" }}
      />
    </>
  );
}

