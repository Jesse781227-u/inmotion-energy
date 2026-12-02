import type { Metadata } from "next";
import { StatementPage } from "@/components/corporate/statement-page";

export const metadata: Metadata = {
  title: "Health, safety and environment",
  description: "How Inmotion Energy plans, controls and stops work so that people and places are not harmed.",
  alternates: { canonical: "/hse" },
};

export default function HsePage() {
  return (
    <StatementPage
      title="Health and safety"
      intro="If it isn’t safe, it stops."
      image="/images/about-hse.jpg"
      imageAlt="Three workers in orange coveralls and hard hats walking across an industrial yard."
      sections={[
        {
          title: "Before work",
          items: [
            { title: "Assess", description: "Know the hazards." },
            { title: "Permit", description: "Signed before high-risk work." },
            { title: "Isolate", description: "Locked and tested dead." },
          ],
        },
        {
          title: "On site",
          items: [
            { title: "Stop", description: "Anyone can stop a job." },
            { title: "Report", description: "Near misses count." },
            { title: "Respond", description: "Emergency drills are run." },
            { title: "Restore", description: "Leave the site clean." },
          ],
        },
      ]}
      notice="Illustrative."
      cta={{
        title: "Raise a concern",
        primary: { label: "Contact the office", href: "/contact" },
        secondary: { label: "Sustainability", href: "/sustainability" },
      }}
    />
  );
}
