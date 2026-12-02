import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { QuotationForm } from "@/components/commercial/quotation-form";
import { DemoNotice } from "@/components/ui/demo-notice";
import { company } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Equipment Quotation",
  description:
    "Build an illustrative equipment quotation enquiry for one or more products from the Inmotion Energy demonstration catalogue.",
  alternates: { canonical: "/equipment/quote" },
};

export default function EquipmentQuotePage() {
  return (
    <>
      <PageHero

        title="Request a quotation"
        intro="Choose the products, then tell us the quantity and where they need to go."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Equipment", href: "/equipment" },
          { label: "Request a quotation" },
        ]}
        
        size="lg"
      />
      <section className="relative overflow-hidden bg-ink py-section">
        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <QuotationForm />
          </div>
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="border border-bone/15 bg-ink-soft/40 p-6">
                <ol className="mt-5 space-y-5">
                  {[
                    {
                      index: "01",
                      title: "Requirement review",
                      body: "The equipment scope, quantity and delivery location are checked against the requirement.",
                    },
                    {
                      index: "02",
                      title: "Technical clarification",
                      body: "Any specification gaps, standards or lead-time questions are raised with the requester.",
                    },
                    {
                      index: "03",
                      title: "Quotation response",
                      body: "A formal quotation would be prepared. In this demo, the enquiry ends at local capture.",
                    },
                  ].map((step) => (
                    <li key={step.index} className="flex gap-4">
                      <div>
                        <p className="font-display text-[1rem] font-medium text-bone">
                          {step.title}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-bone/60">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-4 border border-bone/15 p-6">
                <a
                  href={`tel:${company.phoneHref}`}
                  className="mt-4 flex items-center gap-3 font-display text-lg text-bone transition-colors hover:text-orange"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-orange" />
                  {company.phone}
                </a>
                <p className="mt-2 flex items-center gap-3 text-base text-bone/60">
                  <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                  Or use the consultation form
                </p>
                <Link
                  href="/consultation"
                  className="mt-5 inline-flex items-center gap-2 text-sm text-bone/60 transition-colors hover:text-orange"
                >
                  Request a consultation
                </Link>
              </div>
              <DemoNotice className="mt-4">
                All products and specifications are illustrative. This form does not
                send email, store data on a server or create a commercial order.
              </DemoNotice>
              <Link
                href="/equipment"
                className="group mt-6 inline-flex items-center gap-2 text-sm text-bone/60 transition-colors hover:text-bone"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="h-3 w-3 transition-transform group-hover:-translate-x-0.5"
                />
                Continue browsing equipment
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
