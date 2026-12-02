import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { news } from "@/lib/data/news";
import { formatDate, formatShortDate } from "@/lib/utils";
import { PageHero } from "@/components/ui/page-hero";
import { DemoNotice } from "@/components/ui/demo-notice";
import { TextLink } from "@/components/ui/button";
import { CTASection } from "@/components/ui/cta-section";

export const metadata: Metadata = {
  title: "Newsroom — demonstration announcements",
  description:
    "An illustrative newsroom for the Inmotion Energy website concept. Every announcement is clearly labelled demonstration content and is not an official company statement.",
  alternates: { canonical: "/news" },
  openGraph: {
    type: "website",
    title: "Newsroom — demonstration announcements",
    description:
      "Illustrative announcements about digital, events, catalogue and industry themes. Demonstration content only.",
    url: "/news",
    images: [
      {
        url: "/images/news-digital.jpg",
        width: 1200,
        height: 630,
        alt: "A dark editorial website layout displayed on a laptop.",
      },
    ],
  },
};

export default function NewsPage() {
  const featured = news[0];

  return (
    <>
      <PageHero

        size="lg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "News" },
        ]}
        title="News"
      />
      <section className="relative overflow-hidden bg-paper pb-16 pt-12 text-charcoal lg:pb-24 lg:pt-16">
        <div className="shell relative">
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Link
              href={`/news/${featured.slug}`}
              className="group relative block overflow-hidden bg-charcoal/10 lg:col-span-7"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.03]"
                />
              </div>
            </Link>
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-charcoal/60">
                <span className="text-crimson-deep">{featured.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              </div>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,3.05rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-charcoal">
                <Link
                  href={`/news/${featured.slug}`}
                  className="transition-colors hover:text-crimson"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-body">
                {featured.excerpt}
              </p>
              <div className="mt-7">
                <TextLink href={`/news/${featured.slug}`} tone="light">
                  Read the announcement
                </TextLink>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <DemoNotice tone="light">
              Illustrative announcements.
            </DemoNotice>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-paper pb-section text-charcoal">
        <div className="shell">
          <h2 className="sr-only">Chronological index</h2>
          <ol tabIndex={0} aria-label="All news" className="rail lg:block lg:divide-y lg:divide-charcoal/15 lg:border-b lg:border-charcoal/15">
            {news.map((item, index) => (
              <li key={item.slug}>
                <Link
                  href={`/news/${item.slug}`}
                  className="group grid gap-3 border-t border-charcoal/15 pt-5 lg:grid-cols-12 lg:gap-5 lg:border-t-0 lg:py-8 lg:items-baseline lg:gap-6"
                >
                  <div className="flex items-baseline gap-4 lg:col-span-3">
                    <time
                      dateTime={item.date}
                      className="text-sm text-charcoal/60"
                    >
                      {formatShortDate(item.date)}
                    </time>
                  </div>
                  <div className="min-w-0 lg:col-span-7">
                    <p className="text-sm text-crimson-deep">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-charcoal transition-colors group-hover:text-crimson">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-base leading-relaxed text-body">
                      {item.excerpt}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CTASection
        variant="dark"
        title="Media and company enquiries"
        body="For verified company information, contact Inmotion Energy directly."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Contact the company", href: "/contact" }}
      />
    </>
  );
}

