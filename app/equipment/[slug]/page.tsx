import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { equipment, getEquipment, getRelatedEquipment } from "@/lib/data/equipment";
import { Breadcrumb } from "@/components/ui/page-hero";
import { DemoNotice } from "@/components/ui/demo-notice";
import { ProductActions } from "@/components/commercial/product-actions";
import { EquipmentCard } from "@/components/cards/equipment-card";
import { CTASection } from "@/components/ui/cta-section";
import { ImageReveal } from "@/components/motion/reveal";
import { equipmentDisclosure } from "@/lib/data/company";

export function generateStaticParams() {
  return equipment.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getEquipment(slug);
  if (!product) return { title: "Equipment not found" };
  return {
    title: `${product.name} — ${product.model}`,
    description: `${product.summary} Illustrative equipment catalogue entry from Inmotion Energy.`,
    alternates: { canonical: `/equipment/${product.slug}` },
    openGraph: {
      title: `${product.name} — ${product.model}`,
      description: product.summary,
      images: [{ url: product.image }],
    },
  };
}

export default async function EquipmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getEquipment(slug);
  if (!product) notFound();

  const related = getRelatedEquipment(slug, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-[calc(84px+2.5rem)] sm:pb-24">
        <div className="shell relative">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Equipment", href: "/equipment" },
              { label: product.name },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-bone/60">
                  {product.category}
                </span>
              </div>
              <h1 className="display mt-6 text-[clamp(2.4rem,5vw,4.8rem)] text-bone">
                {product.name}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-bone/15 py-3 text-sm text-bone/60">
                <span>
                  Manufacturer <span className="text-bone/75">{product.manufacturer}</span>
                </span>
                <span aria-hidden="true" className="h-3 w-px bg-bone/15" />
                <span>
                  Model <span className="text-orange">{product.model}</span>
                </span>
              </div>
              <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-bone/60">
                {product.summary}
              </p>
              <div className="mt-8">
                <ProductActions product={product} />
              </div>
            </div>
            <div className="lg:col-span-6">
              <ImageReveal className="relative aspect-square w-full overflow-hidden rounded-2xl bg-paper">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
              <div className="mt-3 flex items-start justify-between gap-6 text-sm text-bone/65">
                <span className="max-w-sm">
                  {product.photo.shows}, shown as an example of the type. Photograph:{" "}
                  <a
                    href={product.photo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-orange"
                  >
                    {product.photo.by}, {product.photo.license}
                  </a>
                  , {product.photo.change ?? "cropped"}.
                </span>
                <Link href="/equipment" className="inline-flex shrink-0 items-center gap-1.5 hover:text-orange">
                  <ArrowLeft aria-hidden="true" className="h-3 w-3" />
                  Back to catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-paper py-section text-charcoal">
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <h2 className="display mt-4 text-display-sm text-charcoal">
                Specification
              </h2>
              <p className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-body">
                {product.description}
              </p>
              <div className="mt-10">
                <div className="flex items-center justify-between border-b border-charcoal/15 pb-3">
                  <h3 className="text-sm text-charcoal/65">
                    Technical specifications
                  </h3>
                </div>
                <dl className="grid sm:grid-cols-2">
                  {product.specs.map((spec, index) => (
                    <div
                      key={spec.label}
                      className={`flex items-baseline justify-between gap-6 border-b border-charcoal/10 py-4 ${
                        index % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:pl-8"
                      }`}
                    >
                      <dt className="text-sm text-charcoal/60">
                        {spec.label}
                      </dt>
                      <dd className="text-right text-base text-charcoal">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-10">
                <h3 className="text-sm text-charcoal/65">
                  Highlights
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {product.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 border-t border-charcoal/15 py-3 text-charcoal/80"
                    >
                      
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <div className="border border-charcoal/20 bg-white/35 p-5">
                  <h2 className="mt-3 font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.03em] text-charcoal">
                    Request a quotation
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-charcoal/65">
                    Add the item to the enquiry list, then provide quantity, delivery
                    location and technical requirements. No checkout or payment.
                  </p>
                  <div className="mt-5">
                    <ProductActions product={product} />
                  </div>
                </div>
              </div>
            </aside>
          </div>
          <div className="mt-14">
            <DemoNotice tone="light">{equipmentDisclosure}</DemoNotice>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ink py-section">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <h2 className="display mt-4 text-display-sm text-bone">Related equipment</h2>
              </div>
              <Link
                href="/equipment"
                className="text-sm text-orange"
              >
                Full catalogue
              </Link>
            </div>
            <div className="rail mt-8 lg:grid lg:grid-cols-3 lg:gap-5">
              {related.map((item) => (
                <EquipmentCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Want to talk it through first?"
        body="Share the duty point, operating environment or standard and the team can frame the right equipment scope before a formal enquiry."
        primary={{ label: "Request a consultation", href: "/consultation" }}
        secondary={{ label: "View the catalogue", href: "/equipment" }}
      />
    </>
  );
}
