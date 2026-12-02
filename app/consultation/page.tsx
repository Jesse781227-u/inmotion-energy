import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { DemoNotice } from "@/components/ui/demo-notice";
import { company } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Request a Consultation",
  description:
    "Start a business conversation with Inmotion Energy Limited about asset development, exploration, oil & gas services, equipment procurement or partnerships.",
  alternates: { canonical: "/consultation" },
};

const guidance = [
  {
    index: "01",
    title: "The opportunity",
    body: "Asset, acreage, field or equipment requirement — and where it sits in its lifecycle.",
  },
  {
    index: "02",
    title: "The decision",
    body: "What needs to be decided, by when, and what the next milestone looks like.",
  },
  {
    index: "03",
    title: "The constraints",
    body: "Location, data, commercial structure, schedule, safety or regulatory considerations.",
  },
];

export default function ConsultationPage() {
  return (
    <>
      <PageHero

        title="Request a consultation"
        intro="Tell us about the asset, the acreage, the field or the equipment."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Consultation" },
        ]}
        
        size="lg"
      />
      <section className="relative overflow-hidden bg-ink py-section">
        <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="border border-bone/15 p-6">
                <a
                  href={`tel:${company.phoneHref}`}
                  className="mt-4 flex items-center gap-3 font-display text-[1.35rem] tracking-[-0.02em] text-bone transition-colors hover:text-orange"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-orange" />
                  {company.phone}
                </a>
                <p className="mt-3 text-base leading-relaxed text-bone/60">
                  Monday–Thursday, 9:00 AM–5:00 PM.
                  <br />
                  Friday, 9:00 AM–3:00 PM.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex text-sm text-bone/65 transition-colors hover:text-orange"
                >
                  Office &amp; map
                </Link>
              </div>
              <div className="mt-4 border border-bone/15 p-6">
                <ul className="mt-4 space-y-4">
                  {guidance.map((item) => (
                    <li key={item.index} className="flex gap-4">
                      <div>
                        <p className="text-base font-medium text-bone/75">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-bone/60">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <DemoNotice className="mt-4">
                This is a demonstration consultation form. Submissions are validated and
                captured in the browser only — no email is sent and no server stores the
                enquiry.
              </DemoNotice>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

