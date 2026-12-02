import type { Metadata } from "next";
import { articles, getFeaturedArticles } from "@/lib/data/articles";
import { articleDisclosure } from "@/lib/data/company";
import { PageHero } from "@/components/ui/page-hero";
import { DemoNotice } from "@/components/ui/demo-notice";
import { CTASection } from "@/components/ui/cta-section";
import { ArticleCard } from "@/components/cards/article-card";
import { InsightsExplorer } from "@/components/editorial/insights-explorer";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Illustrative perspectives on asset development, exploration, equipment, oilfield services and HSE in the Nigerian energy sector. Demonstration editorial from Inmotion Energy.",
  alternates: { canonical: "/insights" },
  openGraph: {
    type: "website",
    title: "Insights",
    description:
      "Illustrative perspectives on asset development, exploration, equipment and the practical work of delivering energy projects.",
    url: "/insights",
    images: [
      {
        url: "/images/insight-asset.jpg",
        width: 1200,
        height: 630,
        alt: "Process modules under construction at a fabrication yard.",
      },
    ],
  },
};

export default function InsightsPage() {
  const lead = getFeaturedArticles()[0] ?? articles[0];

  return (
    <>
      <PageHero

        size="lg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Insights" },
        ]}
        title="Insights"
        intro="Asset development, exploration, equipment and the practical work of delivering energy projects. Illustrative editorial."
      />
      <section className="relative overflow-hidden bg-ink pb-16 pt-12 lg:pb-24 lg:pt-16">
        <div className="shell relative">
          <h2 className="sr-only">Lead story</h2>
          <div className="mt-10">
            <ArticleCard article={lead} variant="feature" priority />
          </div>
          <DemoNotice className="mt-12">{articleDisclosure}</DemoNotice>
        </div>
      </section>
      <InsightsExplorer articles={articles} />
      <CTASection
        title="Have an asset to discuss?"
        body="For a specific asset, brief or procurement package, speak to the team."
      />
    </>
  );
}
