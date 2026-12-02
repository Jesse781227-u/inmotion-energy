import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsItem, news } from "@/lib/data/news";
import { absoluteUrl, formatDate, formatShortDate } from "@/lib/utils";
import { Breadcrumb } from "@/components/ui/page-hero";
import { DemoNotice } from "@/components/ui/demo-notice";
import { TextLink } from "@/components/ui/button";
import { CTASection } from "@/components/ui/cta-section";
import { ContentBlocks } from "@/components/editorial/content-blocks";
import { ShareButtons } from "@/components/editorial/share-buttons";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getNewsItem(slug);

  if (!item) {
    return { title: "Announcement not found" };
  }

  return {
    title: item.title,
    description: item.excerpt,
    alternates: { canonical: `/news/${item.slug}` },
    openGraph: {
      type: "article",
      title: item.title,
      description: item.excerpt,
      url: `/news/${item.slug}`,
      publishedTime: item.date,
      images: [
        {
          url: item.image,
          width: 1200,
          height: 630,
          alt: item.imageAlt,
        },
      ],
    },
  };
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const item = getNewsItem(slug);

  if (!item) {
    notFound();
  }
  const related = news
    .filter((entry) => entry.slug !== item.slug)
    .sort((a, b) => {
      const categoryRank =
        Number(b.category === item.category) - Number(a.category === item.category);
      return categoryRank || b.date.localeCompare(a.date);
    })
    .slice(0, 3);
  const url = absoluteUrl(`/news/${item.slug}`);

  return (
    <>
      <header className="relative overflow-hidden bg-ink">
        <div aria-hidden="true" className="h-[72px] lg:h-[84px]" />
        <div className="relative pb-14 pt-10 sm:pb-16 sm:pt-12">
          <div className="shell relative">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "News", href: "/news" },
                { label: item.category },
              ]}
            />
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-bone/60">
              <span className="text-orange">{item.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={item.date}>{formatDate(item.date)}</time>
            </div>
            <h1 className="display mt-6 max-w-5xl text-[clamp(2.35rem,5.2vw,4.9rem)] text-bone">
              {item.title}
            </h1>
            <p className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-bone/60 sm:text-[1.08rem]">
              {item.excerpt}
            </p>
          </div>
        </div>
      </header>
      <div className="relative overflow-clip bg-paper py-section text-charcoal">
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-8">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal/10">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-charcoal/60">
                  {item.imageAlt}
                </figcaption>
              </figure>
              <div className="mt-10">
                <ContentBlocks blocks={item.content} />
              </div>
              <div className="mt-12 border-t border-charcoal/15 pt-6">
                <DemoNotice tone="light">
                  Demonstration announcement. This item is illustrative content
                  written for the website concept. It does not describe a real
                  Inmotion Energy launch, partnership, event or commercial
                  commitment, and it should not be treated as an official
                  company statement.
                </DemoNotice>
              </div>
            </div>
            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="space-y-8 lg:sticky lg:top-28">
                <div className="border border-charcoal/15 p-6">
                  <dl className="mt-5 space-y-3 text-base">
                    <div className="flex justify-between gap-4 border-b border-charcoal/10 pb-2">
                      <dt className="text-charcoal/60">Category</dt>
                      <dd className="text-right font-medium text-charcoal">
                        {item.category}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-charcoal/10 pb-2">
                      <dt className="text-charcoal/60">Published</dt>
                      <dd className="text-right text-charcoal">
                        <time dateTime={item.date}>{formatShortDate(item.date)}</time>
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-charcoal/10 pb-2">
                      <dt className="text-charcoal/60">Status</dt>
                      <dd className="text-right font-medium text-crimson">
                        Demonstration
                      </dd>
                    </div>
                  </dl>
                </div>
                <div>
                  <div className="mt-4">
                    <ShareButtons title={item.title} url={url} />
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <section className="relative overflow-hidden border-t border-bone/10 bg-ink-soft py-16 lg:py-24">
        <div className="shell relative">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-bone/15 pb-5">
            <TextLink href="/news">All announcements</TextLink>
          </div>
          <h2 className="sr-only">Related announcements</h2>
          <div className="divide-y divide-bone/10">
            {related.map((entry, index) => (
              <Link
                key={entry.slug}
                href={`/news/${entry.slug}`}
                className="group grid gap-4 py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="min-w-0 sm:col-span-8">
                  <p className="text-sm text-bone/60">
                    <span className="text-orange">{entry.category}</span>
                    <span aria-hidden="true"> · </span>
                    {formatShortDate(entry.date)}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.3rem,2.3vw,1.95rem)] font-medium leading-[1.08] tracking-[-0.03em] text-bone transition-colors group-hover:text-orange">
                    {entry.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        variant="flame"
        title="Media and company enquiries"
        body="For verified company information, a project enquiry or a media question, contact the Inmotion Energy team directly."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Contact the company", href: "/contact" }}
      />
    </>
  );
}
