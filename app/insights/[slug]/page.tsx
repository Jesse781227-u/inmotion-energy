import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/lib/data/articles";
import { articleDisclosure } from "@/lib/data/company";
import { absoluteUrl, formatDate, formatShortDate, readingLabel } from "@/lib/utils";
import { Breadcrumb } from "@/components/ui/page-hero";
import { DemoNotice } from "@/components/ui/demo-notice";
import { TextLink } from "@/components/ui/button";
import { CTASection } from "@/components/ui/cta-section";
import { ContentBlocks, getContentHeadings } from "@/components/editorial/content-blocks";
import { ShareButtons } from "@/components/editorial/share-buttons";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    return { title: "Article not found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `/insights/${article.slug}`,
      publishedTime: article.date,
      authors: [article.author],
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const headings = getContentHeadings(article.content);
  const related = articles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => {
      const categoryRank =
        Number(b.category === article.category) -
        Number(a.category === article.category);
      return categoryRank || b.date.localeCompare(a.date);
    })
    .slice(0, 3);

  const url = absoluteUrl(`/insights/${article.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.date,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: "Inmotion Energy Limited" },
    image: absoluteUrl(article.image),
    articleSection: article.category,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isAccessibleForFree: true,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>
        <header className="relative overflow-hidden bg-ink pb-14 pt-[calc(84px+clamp(3rem,6vw,5rem))] sm:pb-16">
          <div className="shell relative">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Insights", href: "/insights" },
                { label: article.category },
              ]}
            />
            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-bone/60">
              <span className="text-orange">{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{readingLabel(article.readingTime)}</span>
            </div>
            <h1 className="display mt-6 max-w-5xl text-[clamp(2.45rem,5.6vw,5.4rem)] text-bone">
              {article.title}
            </h1>
            <div className="mt-10 grid gap-8 border-t border-bone/15 pt-7 lg:grid-cols-12 lg:gap-10">
              <p className="max-w-2xl text-[1.02rem] leading-relaxed text-bone/65 sm:text-[1.08rem] lg:col-span-7">
                {article.excerpt}
              </p>
              <div className="lg:col-span-5 lg:justify-self-end lg:self-end lg:text-right">
                <p className="mt-1.5 font-display text-lg tracking-[-0.02em] text-bone">
                  {article.author}
                </p>
              </div>
            </div>
          </div>
        </header>
        <figure>
          <div className="relative h-[42vh] min-h-[18rem] w-full overflow-hidden bg-ink-soft sm:h-[56vh] sm:min-h-[24rem]">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
          </div>
          <figcaption className="shell flex items-start gap-3 border-b border-bone/10 py-4 text-sm leading-relaxed text-bone/60">
            <span className="max-w-3xl normal-case tracking-[0.02em]">
              {article.imageAlt}
            </span>
          </figcaption>
        </figure>
        <div className="relative overflow-clip bg-paper py-section text-charcoal">
          <div className="shell relative">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <aside className="lg:col-span-3">
                <div className="space-y-9 lg:sticky lg:top-28">
                  <div>
                    <div className="mt-4">
                      <ShareButtons title={article.title} url={url} />
                    </div>
                  </div>

                  {headings.length > 0 && (
                    <nav aria-label="In this note">
                      <ol className="mt-4 border-l border-charcoal/15">
                        {headings.map((heading, index) => (
                          <li key={heading.id}>
                            <a
                              href={`#${heading.id}`}
                              className="group flex gap-3 border-l-2 border-transparent py-2 pl-3 pr-2 text-sm leading-relaxed text-charcoal/65 transition-colors hover:border-orange hover:text-charcoal"
                            >
                              <span>{heading.text}</span>
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>
                  )}

                  <DemoNotice tone="light">{articleDisclosure}</DemoNotice>
                </div>
              </aside>
              <div className="min-w-0 lg:col-span-8 lg:col-start-5">
                <ContentBlocks blocks={article.content} />
                <div className="mt-16 border-t border-charcoal/15 pt-8">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="mt-2 font-display text-xl font-medium tracking-[-0.02em] text-charcoal">
                        {article.author}
                      </p>
                      <p className="mt-3 max-w-md text-base leading-relaxed text-body">
                        The editorial desk writes the demonstration notes on this
                        site. The byline is illustrative and does not represent an
                        official Inmotion Energy publication.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
      <section className="relative overflow-hidden border-t border-bone/10 bg-ink-soft py-16 lg:py-24">
        <div className="shell relative">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-bone/15 pb-5">
            <TextLink href="/insights">All insights</TextLink>
          </div>
          <h2 className="sr-only">Related articles</h2>
          <div className="divide-y divide-bone/10">
            {related.map((item, index) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group grid gap-4 py-7 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="min-w-0 sm:col-span-8">
                  <p className="text-sm text-bone/60">
                    <span className="text-orange">{item.category}</span>
                    <span aria-hidden="true"> · </span>
                    {formatShortDate(item.date)}
                    <span aria-hidden="true"> · </span>
                    {readingLabel(item.readingTime)}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.3rem,2.3vw,1.95rem)] font-medium leading-[1.08] tracking-[-0.03em] text-bone transition-colors group-hover:text-orange">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        variant="flame"
        title="Working on something similar?"
        body="Tell us what the next phase of your project needs."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "Browse resources", href: "/resources" }}
      />
    </>
  );
}
