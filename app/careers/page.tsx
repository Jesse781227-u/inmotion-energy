import type { Metadata } from "next";
import Image from "next/image";
import { CareersForm } from "@/components/forms/careers-form";
import { EditorialRows } from "@/components/corporate/editorial-rows";
import { ImageReveal } from "@/components/motion/reveal";
import { CTASection } from "@/components/ui/cta-section";
import { DemoNotice } from "@/components/ui/demo-notice";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "The disciplines behind asset development, exploration and oil and gas services at Inmotion Energy, and how to register your interest.",
  alternates: { canonical: "/careers" },
};

const disciplines = [
    { title: "Subsurface", description: "Geology and reservoirs." },
    { title: "Engineering", description: "Wells and facilities." },
    { title: "Field", description: "Install, test, maintain." },
    { title: "Safety", description: "People and sites." },
    { title: "Commercial", description: "Contracts and supply." },
  ];

const process = [
    { title: "Register", description: "Use the form below." },
    { title: "Talk", description: "With someone in the trade." },
    { title: "Interview", description: "Technical and practical." },
    { title: "Start", description: "Offer, then safety induction." },
  ];

export default function CareersPage() {
  return (
    <>
      <PageHero
        size="lg"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        title="Careers"
        intro="No vacancies listed. Register your interest."
        image="/images/welder.jpg"
        imageAlt="A welder in a protective mask joining two sections of steel pipe."
      />
      <section className="bg-paper py-section text-charcoal">
        <div className="shell">
          <SectionHeader tone="light" title="Disciplines" />
          <EditorialRows tone="light" className="mt-12 lg:mt-16" items={disciplines} />
        </div>
      </section>
      <section className="bg-ink py-section">
        <div className="shell">
          <SectionHeader
            tone="dark"
            title="How hiring works"
            intro="We never charge applicants."
          />
          <EditorialRows tone="dark" className="mt-12 lg:mt-16" items={process} />
          <DemoNotice className="mt-8">
            Illustrative.
          </DemoNotice>
        </div>
      </section>
      <section id="register" className="scroll-mt-24 bg-paper py-section text-charcoal">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="display text-display-md">Register your interest</h2>
            <ImageReveal className="relative mt-10 hidden aspect-[4/3] w-full bg-charcoal/5 lg:block">
              <Image
                src="/images/hse-team.jpg"
                alt="Three workers in orange coveralls and hard hats crossing a yard."
                fill
                sizes="40vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <CareersForm />
          </div>
        </div>
      </section>
      <CTASection
        title="Questions about working here"
        primary={{ label: "Contact the office", href: "/contact" }}
        secondary={{ label: "About the company", href: "/about" }}
      />
    </>
  );
}
