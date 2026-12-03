import type { Metadata } from "next";
import { Experience } from "@/src/components/Experience";
import { CompanyFilm } from "@/components/home/company-film";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { InsightsSection } from "@/components/home/insights-section";
import { CTASection } from "@/components/ui/cta-section";
import { company } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Inmotion Energy Limited | Oil and gas, Nigeria",
  description:
    "Powering the development of tomorrow's energy assets. Inmotion Energy Limited works across oil and gas asset development, exploration and specialised industry services in Nigeria.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: "https://inmotionenergy.example",
    description:
      "Nigerian oil and gas company focused on asset development, exploration and oil & gas services.",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.postalCode,
      addressCountry: "NG",
    },
    telephone: company.phone,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "09:00",
        closes: "15:00",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Experience />
      <FeaturedProjects />
      <InsightsSection />
      <CompanyFilm />
      <CTASection
        variant="flame"
        title="Tell us what you’re developing."
        body="Asset development, exploration, field services or equipment. We’ll start from where the work stands today."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Equipment quotation", href: "/equipment/quote" }}
      />
    </>
  );
}
