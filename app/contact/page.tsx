import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { LocationMap } from "@/components/contact/location-map";
import { DemoNotice } from "@/components/ui/demo-notice";
import { company, companyAddressLines } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Inmotion Energy Limited at 33 Kumasi Crescent, Find the office Office hours, telephone and a demonstration contact form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero

        title="Contact"
        intro="Call or visit the Abuja office, or send an enquiry below."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />
      <section className="relative overflow-hidden bg-paper py-section text-charcoal">
        <div className="shell relative">
          <div className="grid gap-4 border-b border-charcoal/15 pb-10 md:grid-cols-3">
            <div className="flex gap-4">
              <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-crimson" />
              <div>
                <address className="mt-2 not-italic text-base leading-relaxed text-charcoal/75">
                  {companyAddressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-crimson" />
              <div>
                <a
                  href={`tel:${company.phoneHref}`}
                  className="mt-2 block text-base text-charcoal/75 transition-colors hover:text-crimson"
                >
                  {company.phone}
                </a>
                <p className="mt-1 text-sm text-charcoal/60">
                  Enquiries by telephone or web form.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-crimson" />
              <div>
                <dl className="mt-2 space-y-1 text-base text-charcoal/70">
                  {company.hours.map((entry) => (
                    <div key={entry.days} className="flex gap-3">
                      <dt className="min-w-[7.5rem]">{entry.days}</dt>
                      <dd className="text-charcoal/60">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h2 className="display mt-4 text-display-sm text-charcoal">
                Find the office
              </h2>
              <div className="mt-6">
                <LocationMap />
              </div>
              <div className="mt-4">
                <DemoNotice tone="light">Approximate location. Not to scale.</DemoNotice>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="border-t border-charcoal/15 pt-8">
                <ContactForm />
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-charcoal/15 pt-6">
            <p className="text-base text-charcoal/60">
              Planning a project conversation instead?
            </p>
            <Link
              href="/consultation"
              className="group inline-flex items-center gap-2 text-sm text-charcoal/70 transition-colors hover:text-crimson"
            >
              Request a consultation
              
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

