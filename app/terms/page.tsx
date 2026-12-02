import type { Metadata } from "next";
import { PolicyPage } from "@/components/corporate/policy-page";
import { company } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms on which this demonstration website is made available.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of use"
      intro="The terms on which this website is made available."
      sections={[
        {
          title: "What this website is",
          body: [
            `It is a demonstration prepared for ${company.name}. The company name, business areas, address, telephone number and office hours are real. Projects, products, articles, news and documents are fictional examples. The pages on leadership, hiring, safety, sustainability and suppliers are drafts that the company has not approved.`,
          ],
        },
        {
          title: "No offer",
          body: ["Nothing here is an offer to sell, a quotation, an investment proposal or a job offer. Submitting a form creates no contract."],
        },
        {
          title: "Technical content",
          body: ["Specifications, datasheets and articles are examples. Do not use them to design, buy, install or operate equipment."],
        },
        {
          title: "Images and models",
          body: ["Photographs, footage and 3D models belong to their authors and are used under the licences listed on the credits page. They do not show company sites, or equipment the company owns or supplies. Maker names visible in photographs belong to their owners, who have no connection with this website."],
        },
        {
          title: "Other websites",
          body: ["Links to other websites are for convenience. The company does not control what they publish."],
        },
      ]}
      notice="A working draft for the demonstration. The company's lawyers should replace it before launch."
    />
  );
}
