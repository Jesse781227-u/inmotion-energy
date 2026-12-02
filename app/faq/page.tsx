import type { Metadata } from "next";
import { CTASection } from "@/components/ui/cta-section";
import { PageHero } from "@/components/ui/page-hero";
import { company, companyAddressLines } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Questions and answers",
  description: "Answers about Inmotion Energy, its equipment catalogue, quotations and this website.",
  alternates: { canonical: "/faq" },
};

const groups = [
  {
    title: "The company",
    items: [
      { q: "What does Inmotion Energy do?", a: `${company.name} works in the development of oil and gas assets, exploration, and oil and gas services.` },
      { q: "Where is the office?", a: `${companyAddressLines.join(", ")}.` },
      { q: "When is the office open?", a: company.hours.map((entry) => `${entry.days}, ${entry.time}`).join(". ") + "." },
      { q: "Are you hiring?", a: "No vacancies are listed at the moment. You can register your interest on the careers page." },
    ],
  },
  {
    title: "Equipment",
    items: [
      { q: "Are the products real?", a: "The catalogue is a demonstration. Product names, manufacturers and specifications are fictional." },
      { q: "Do the photographs show the exact product?", a: "No. They show real equipment of the same type, made by other companies. Each product page says what is in its photograph." },
      { q: "How do I ask for a price?", a: "Add products to the enquiry list, then fill in the quotation form with quantities and a delivery location." },
      { q: "Can I buy online?", a: "No. There is no checkout or payment on this website." },
    ],
  },
  {
    title: "This website",
    items: [
      { q: "What happens to the forms I fill in?", a: "They are checked and kept in your own browser. Nothing is emailed or sent to a server." },
      { q: "Where do the photographs and models come from?", a: "From public and licensed collections. The authors are listed on the credits page." },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Questions" }]}
        title="Questions and answers"
        intro="About the company, the equipment catalogue and this website."
      />
      <section className="bg-paper py-section text-charcoal">
        <div className="shell space-y-20">
          {groups.map((group) => (
            <div key={group.title} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
              <h2 className="display text-display-md lg:col-span-4">{group.title}</h2>
              <div className="lg:col-span-7 lg:col-start-6">
                {group.items.map((item) => (
                  <details key={item.q} className="group border-t border-charcoal/15 last:border-b">
                    <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-6 font-display text-xl font-medium [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span aria-hidden="true" className="relative h-4 w-4 shrink-0 self-center">
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-4 -translate-y-1/2 bg-charcoal" />
                        <span className="absolute left-1/2 top-0 h-4 w-[1.5px] -translate-x-1/2 bg-charcoal transition-transform duration-300 group-open:scale-y-0" />
                      </span>
                    </summary>
                    <p className="max-w-xl pb-7 text-lg leading-relaxed text-body">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CTASection
        title="Ask us directly"
        body="Call the Abuja office or send a message."
        primary={{ label: "Contact the office", href: "/contact" }}
        secondary={{ label: "Request a quotation", href: "/equipment/quote" }}
      />
    </>
  );
}
