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

