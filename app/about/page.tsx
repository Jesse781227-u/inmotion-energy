import type { Metadata } from "next";
import Image from "next/image";
import { company, companyAddressLines } from "@/lib/data/company";
import { resources } from "@/lib/data/resources";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section";
import { CTASection } from "@/components/ui/cta-section";
import { ImageReveal } from "@/components/motion/reveal";
import { DownloadBlock } from "@/components/corporate/download-block";
import { MetaList } from "@/components/corporate/meta-list";
import { HorizontalScroll } from "@/components/motion/horizontal-scroll";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "About | Inmotion Energy Limited" },
  description:
    "Inmotion Energy Limited is a Nigerian oil and gas company working across asset development, exploration and oil & gas services.",
  alternates: { canonical: "/about" },
};

const pages = [
  { title: "History", href: "/history", image: "/images/offshore-dusk.jpg" },
  { title: "Leadership", href: "/leadership", image: "/images/refinery-aerial-2.jpg" },
  { title: "Health and safety", href: "/hse", image: "/images/hse-team.jpg" },
  { title: "Sustainability", href: "/sustainability", image: "/images/pipeline.jpg" },
  { title: "Careers", href: "/careers", image: "/images/welder.jpg" },
];

export default function AboutPage() {
  const profile = resources.find((resource) => resource.slug === "corporate-profile");

  return (
    <>
      <PageHero
        size="lg"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
        title="About Inmotion Energy"
        intro="A Nigerian oil and gas company, based in Abuja."
        image="/images/about-hero.jpg"
        imageAlt="Offshore production platform illuminated at dusk, with its flare stack burning above the sea."
      />
      <section className="bg-paper py-section text-charcoal">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <ImageReveal className="relative aspect-[5/4] w-full bg-charcoal/5 lg:col-span-5 lg:aspect-[4/5]">
            <Image
              src="/images/about-approach.jpg"
              alt="Large pipeline sections staged at a construction site, with workers and excavation equipment behind."
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </ImageReveal>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-center">
            <h2 className="display text-display-md">The company</h2>
            <MetaList
              tone="light"
              className="mt-8"
              items={[
                { label: "Business areas", value: company.businessAreas.join(", ") },
                { label: "Office", value: companyAddressLines.join(", ") },
                { label: "Telephone", value: company.phone, href: `tel:${company.phoneHref}` },
              ]}
            />
          </div>
        </div>
      </section>
      <HorizontalScroll label="More about the company" className="bg-ink" trackClassName="items-center gap-4 px-gutter pt-16 lg:gap-6">
        {pages.map((page) => (
          <Link key={page.href} href={page.href} className="group relative block h-[64svh] w-[74vw] shrink-0 overflow-hidden sm:w-[46vw] lg:w-[34vw]">
            <Image
              src={page.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 74vw, 34vw"
              className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <h2 className="display absolute bottom-6 left-6 text-display-md text-bone">{page.title}</h2>
          </Link>
        ))}
      </HorizontalScroll>
      <section className="bg-paper py-section text-charcoal">
        <div className="shell">
          <SectionHeader tone="light" title="Company profile" />
          <DownloadBlock
            className="mt-10"
            tone="light"
            title={profile?.title ?? "Corporate Profile"}
            description="A short overview of the company."
            file={profile?.file ?? "/documents/corporate-profile.pdf"}
            fileLabel="Download profile"
            meta={["PDF", profile?.fileSize ?? "Generated on demand"]}
            note="Illustrative document."
            secondary={{ label: "Resources library", href: "/resources" }}
          />
        </div>
      </section>
      <CTASection
        variant="dark"
        title="Talk to the Abuja office"
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Contact the office", href: "/contact" }}
      />
    </>
  );
}
