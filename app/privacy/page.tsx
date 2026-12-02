import type { Metadata } from "next";
import { PolicyPage } from "@/components/corporate/policy-page";
import { company } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this website keeps, where it keeps it and how to remove it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy"
      intro="What this website keeps, where it keeps it and how to remove it."
      sections={[
        {
          title: "Forms",
          body: [
            "The contact, consultation, quotation and careers forms are demonstrations. What you type is checked in your browser and kept there. It is not emailed, sent to a server or seen by the company.",
            "The browser keeps the last 25 submissions. A file chosen in the consultation form is not uploaded.",
          ],
        },
        {
          title: "Enquiry list",
          body: ["Products you add to the enquiry list are kept in your browser so that they are there when you come back."],
        },
        {
          title: "Cookies and tracking",
          body: [
            "The pages set no cookies and use no analytics or advertising trackers. The company that hosts the website may keep ordinary server logs, such as the address and time of each request.",
          ],
        },
        {
          title: "Links to other websites",
          body: ["Links to Google Maps, LinkedIn, X and the sources on the credits page open those websites, which have their own policies."],
        },
        {
          title: "Removing your data",
          body: ["Clear this website's data in your browser settings. That removes the enquiry list and every saved form."],
        },
        {
          title: "Contact",
          body: [`Questions about privacy can be put to the Abuja office on ${company.phone}.`],
        },
      ]}
      notice="This describes the demonstration website. It needs review by the company's lawyers before the forms are connected to anything, including against the Nigeria Data Protection Act."
    />
  );
}
