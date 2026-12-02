import type { Metadata } from "next";
import { StatementPage } from "@/components/corporate/statement-page";

export const metadata: Metadata = {
  title: "Suppliers",
  description: "What Inmotion Energy looks for in a supplier and how to introduce your company.",
  alternates: { canonical: "/suppliers" },
};

export default function SuppliersPage() {
  return (
    <StatementPage
      title="Suppliers"
      intro="Sell to us."
      image="/images/offshore-aerial.jpg"
      imageAlt="A red semi-submersible drilling rig moored at a yard."
      sections={[
        {
          title: "We ask for",
          items: [
            { title: "Traceability", description: "Certificates that match." },
            { title: "Safety", description: "A record you can show." },
            { title: "Local content", description: "Where value stays." },
            { title: "Dates", description: "Ones you can keep." },
          ],
        },
        {
          title: "You get",
          items: [
            { title: "Scope", description: "In writing, before price." },
            { title: "Fairness", description: "Bids compared alike." },
            { title: "No gifts", description: "We don’t accept them." },
          ],
        },
      ]}
      notice="Illustrative."
      cta={{
        title: "Introduce your company",
        primary: { label: "Contact the office", href: "/contact" },
        secondary: { label: "Equipment catalogue", href: "/equipment" },
      }}
    />
  );
}
