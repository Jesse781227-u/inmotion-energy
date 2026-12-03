import type { Metadata } from "next";
import { StatementPage } from "@/components/corporate/statement-page";

export const metadata: Metadata = {
  title: "Sustainability",
  description: "Safety, environment, host communities and Nigerian content at Inmotion Energy.",
  alternates: { canonical: "/sustainability" },
};

export default function SustainabilityPage() {
  return (
    <StatementPage
      title="Sustainability"
      intro="Safety, environment, communities and local content."
      image="/images/hse-team.jpg"
      imageAlt="Three workers in orange coveralls and hard hats crossing a yard."
      sections={[
        {
          title: "Safety",
          items: [
            { title: "Permits", description: "No hot work or confined-space entry without one." },
            { title: "Stop work", description: "Anyone can stop a job they think is unsafe." },
            { title: "Reporting", description: "Every incident and near miss is reported." },
          ],
        },
        {
          title: "Environment",
          items: [
            { title: "Flaring", description: "Use the gas instead of burning it." },
            { title: "Leaks", description: "Find them and fix them." },
            { title: "Spills", description: "Contain, clean up, report." },
          ],
        },
        {
          title: "Communities",
          items: [
            { title: "Engagement", description: "Talk to host communities before equipment arrives." },
            { title: "Local hiring", description: "People from nearby communities first." },
          ],
        },
        {
          title: "Local content",
          intro: "Nigerian companies and workers first, as the Nigerian Oil and Gas Industry Content Development Act requires.",
          items: [
            { title: "Nigerian suppliers", description: "Considered first for goods and services." },
            { title: "Skills", description: "Training for Nigerian engineers and technicians." },
          ],
        },
      ]}
      notice="Illustrative. No targets are claimed."
      cta={{
        title: "Supply us or raise a concern",
        primary: { label: "Contact the office", href: "/contact" },
        secondary: { label: "Careers", href: "/careers" },
      }}
    />
  );
}
