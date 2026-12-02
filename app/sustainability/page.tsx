import type { Metadata } from "next";
import { StatementPage } from "@/components/corporate/statement-page";

export const metadata: Metadata = {
  title: "Sustainability and communities",
  description: "Emissions, host communities and Nigerian content in Inmotion Energy's approach to oil and gas work.",
  alternates: { canonical: "/sustainability" },
};

export default function SustainabilityPage() {
  return (
    <StatementPage
      title="Sustainability"
      intro="Emissions, communities and local content."
      image="/images/pipeline.jpg"
      imageAlt="Workers among large pipe sections on a construction site."
      sections={[
        {
          title: "What we work on",
          items: [
            { title: "Flaring", description: "Use the gas." },
            { title: "Leaks", description: "Find them and fix them." },
            { title: "Communities", description: "Talk before equipment arrives." },
            { title: "Local hiring", description: "Nearby people first." },
            { title: "Nigerian suppliers", description: "Considered first." },
          ],
        },
      ]}
      notice="Illustrative. No targets are claimed."
      cta={{
        title: "Supply us",
        primary: { label: "Supplier information", href: "/suppliers" },
        secondary: { label: "Health and safety", href: "/hse" },
      }}
    />
  );
}
