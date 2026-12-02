import type { Metadata } from "next";
import { HorizontalScroll } from "@/components/motion/horizontal-scroll";
import { CTASection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Company history",
  description: "Inmotion Energy today, and the history of the Nigerian oil and gas industry.",
  alternates: { canonical: "/history" },
};

/** Public history of the industry. None of these entries describes the company. */
const industry = [
  { year: "1956", text: "Oil found at Oloibiri." },
  { year: "1958", text: "First crude exported." },
  { year: "1971", text: "Nigeria joins OPEC." },
  { year: "1977", text: "NNPC formed." },
  { year: "1991", text: "Capital moves to Abuja." },
  { year: "1999", text: "First LNG cargo." },
  { year: "2010", text: "Nigerian Content Act." },
  { year: "2021", text: "Petroleum Industry Act." },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        size="lg"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Company history" }]}
        title="Company history"
        intro="The company’s founding date and milestones are still to be supplied."
        image="/images/offshore-dusk.jpg"
        imageAlt="An offshore production platform lit at dusk, with a flare burning to one side."
      />
      <HorizontalScroll
        label="Oil and gas in Nigeria"
        className="bg-paper text-charcoal"
        trackClassName="items-center gap-[8vw] px-gutter"
      >
        <h2 className="display w-[76vw] shrink-0 text-display-lg sm:w-[50vw] lg:w-[34vw]">Oil and gas in Nigeria</h2>
        {industry.map((entry) => (
          <div key={entry.year} className="w-[64vw] shrink-0 sm:w-[38vw] lg:w-[24vw]">
            <p className="display text-[clamp(4.5rem,12vw,11rem)]">{entry.year}</p>
            <p className="mt-4 text-xl text-body">{entry.text}</p>
          </div>
        ))}
      </HorizontalScroll>
      <CTASection
        title="Work with us"
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "What we do", href: "/what-we-do" }}
      />
    </>
  );
}
