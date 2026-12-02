import type { Metadata } from "next";
import { StatementPage } from "@/components/corporate/statement-page";

export const metadata: Metadata = {
  title: "Leadership and governance",
  description: "How decisions are made, reviewed and recorded at Inmotion Energy.",
  alternates: { canonical: "/leadership" },
};

export default function LeadershipPage() {
  return (
    <StatementPage
      title="Leadership"
      intro="Who decides, and who checks."
      image="/images/refinery-aerial-2.jpg"
      imageAlt="Aerial view of a refinery and tank farm beside a river."
      sections={[
        {
          title: "Roles",
          items: [
            { title: "Board", description: "Direction and oversight." },
            { title: "Chief executive", description: "Day-to-day running." },
            { title: "Technical", description: "Engineering quality." },
            { title: "Operations", description: "Field work and safety." },
            { title: "Finance", description: "Budgets and contracts." },
          ],
        },
        {
          title: "Decisions",
          items: [
            { title: "Owned", description: "One person answers for each." },
            { title: "Reviewed", description: "Checked by someone else." },
            { title: "Recorded", description: "Written down and kept." },
          ],
        },
      ]}
      notice="Illustrative. Names to be supplied."
      cta={{
        title: "Speak to the company",
        primary: { label: "Contact the office", href: "/contact" },
        secondary: { label: "Company history", href: "/history" },
      }}
    />
  );
}
