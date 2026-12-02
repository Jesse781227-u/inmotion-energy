import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { DemoNotice } from "@/components/ui/demo-notice";
import { ButtonLink } from "@/components/ui/button";
import { imageCredits } from "@/lib/data/credits";

export const metadata: Metadata = {
  title: "Credits — photography & licensing",
  description:
    "Photography, footage and licensing credits for the Inmotion Energy website demonstration, including Wikimedia Commons and Mixkit source collections.",
  alternates: { canonical: "/credits" },
  openGraph: {
    type: "website",
    title: "Credits — photography & licensing",
    description:
      "Source collections and license types used by the Inmotion Energy website demonstration. Imagery is illustrative.",
    url: "/credits",
    images: [
      {
        url: "/images/refinery-aerial.jpg",
        width: 1200,
        height: 630,
        alt: "Aerial view of refinery infrastructure.",
      },
    ],
  },
};

const collections = [
  {
    name: "Wikimedia Commons",
    href: "https://commons.wikimedia.org",
    display: "commons.wikimedia.org",
    kind: "Photography",
    description:
      "Industrial, offshore, pipeline, refinery and equipment photography and video contributed by Wikimedia Commons editors. Each file carries its own author, license and attribution record on its file page.",
    licenses: ["CC BY 3.0", "CC BY 4.0", "CC BY-SA 3.0 NL", "CC BY-SA 4.0", "CC0 1.0", "Public domain"],
  },
  {
    name: "Mixkit",
    href: "https://mixkit.co",
    display: "mixkit.co",
    kind: "Stock footage",
    description:
      "Atmospheric background footage used in the demonstration video sections. The Mixkit Free License permits commercial and non-commercial use without a required attribution.",
    licenses: ["Mixkit Free License"],
  },
  {
    name: "Sketchfab",
    href: "https://sketchfab.com/3d-models/piattaforma-216c94f15e2b4e72949d57de4d2be5c8",
    display: "sketchfab.com",
    kind: "3D models",
    description:
      "Offshore platform: “piattaforma” by lucasassone, CC BY 4.0. Changed: sea removed, columns extended, geometry reduced, materials replaced. Subsea tree: “Hunting Subsea Horiz Tree 001” by QuintinTAnderson, CC BY 4.0. Changed: logos and cable removed, geometry reduced, materials replaced. Pipeline: “Old rusty pipeline” by Samuel Lee, CC BY 4.0. Changed: textures resized.",
    licenses: ["CC BY 4.0"],
  },
  {
    name: "Poly Haven and ambientCG",
    href: "https://polyhaven.com",
    display: "polyhaven.com",
    kind: "Sky and surface textures",
    description:
      "Sky lighting from Poly Haven (Kloofendal Overcast Pure Sky); steel, concrete and sand surfaces from ambientCG.",
    licenses: ["CC0 1.0"],
  },
];

const licenses = [
  {
    code: "CC BY 4.0",
    name: "Creative Commons Attribution 4.0",
    requirement:
      "Attribution required. Commercial use and adaptation permitted with credit to the author.",
  },
  {
    code: "CC BY-SA 4.0",
    name: "Creative Commons Attribution-ShareAlike 4.0",
    requirement:
      "Attribution required. Adaptations must be shared under the same license.",
  },
  {
    code: "CC0 1.0",
    name: "Creative Commons Zero 1.0",
    requirement:
      "Public domain dedication. No attribution required, though credit is good practice.",
  },
  {
    code: "Public domain",
    name: "Public domain",
    requirement:
      "No known copyright restrictions in the source jurisdiction. Attribution is not required.",
  },
  {
    code: "Mixkit Free License",
    name: "Mixkit free license",
    requirement:
      "Free use in commercial and non-commercial projects. Attribution not required under the source license.",
  },
];

export default function CreditsPage() {
  return (
    <>
      <PageHero

        size="lg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Credits" },
        ]}
        title={
          <>
            Images with
            <br />
            a source.
          </>
        }
        intro={
          <>
            Photography and footage used across this demonstration come from
            public collections. This page records the source collections and
            license types, and states plainly where attribution stops.
          </>
        }
        aside={
          <div className="border-l border-bone/15 pl-5">
            <p className="mt-6 max-w-[15rem] text-base leading-relaxed text-bone/60">
              File-level author and license records live on the source
              collection pages linked below.
            </p>
          </div>
        }
      />
      <section className="relative overflow-clip bg-paper py-section text-charcoal">
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <h2 className="display mt-6 text-display-sm text-charcoal">
                  Credit where
                  <br />
                  it is due.
                </h2>
                <p className="mt-6 max-w-sm text-base leading-relaxed text-body">
                  Images are selected to convey the look of energy
                  infrastructure, not to document Inmotion Energy operations.
                  They are illustrative, and the credits below describe the
                  collections they come from.
                </p>
                <div className="mt-8">
                  <DemoNotice tone="light">
                    Photographs and footage are illustrative. They are not
                    records of Inmotion Energy facilities, projects, people or
                    clients, and no endorsement by a photographer or collection
                    is implied.
                  </DemoNotice>
                </div>
                <div className="mt-8">
                  <ButtonLink href="/resources" variant="dark">
                    Back to resources
                  </ButtonLink>
                </div>
              </div>
            </aside>
            <div className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-charcoal/20 pb-3">
                <h3 className="text-sm text-charcoal/60">
                  Source collections
                </h3>
                <p className="text-sm text-charcoal/60">
                  {collections.length} collections
                </p>
              </div>
              <div className="divide-y divide-charcoal/15 border-b border-charcoal/15">
                {collections.map((collection, index) => (
                  <article
                    key={collection.name}
                    className="grid gap-5 py-8 sm:grid-cols-12"
                  >
                    <div className="min-w-0 sm:col-span-7">
                      <p className="text-sm text-crimson">
                        {collection.kind}
                      </p>
                      <h4 className="mt-2 font-display text-2xl font-medium tracking-[-0.025em] text-charcoal">
                        {collection.name}
                      </h4>
                      <p className="mt-3 max-w-xl text-base leading-relaxed text-body">
                        {collection.description}
                      </p>
                      <a
                        href={collection.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-sm text-charcoal/65 transition-colors hover:text-crimson"
                      >
                        {collection.display}
                        <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      </a>
                    </div>
                    <div className="sm:col-span-3 sm:text-right">
                      <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-charcoal/60">
                        {collection.licenses.map((license) => (
                          <li key={license}>{license}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/65">
                No contributor names are invented on this page. Author and
                file-level license details are maintained on each source
                collection page and should be checked there before reuse.
                Other reference sources, including Unsplash, would be recorded
                here if introduced in a future build.
              </p>
              <div className="mt-14">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-charcoal/20 pb-3">
                  <h3 className="text-sm text-charcoal/60">
                    File-level credits
                  </h3>
                  <p className="text-sm text-charcoal/60">
                    {imageCredits.length} source images
                  </p>
                </div>
                <div className="border-b border-charcoal/15">
                  {imageCredits.map((credit, index) => (
                    <div
                      key={`${credit.title}-${index}`}
                      className="grid gap-2 border-b border-charcoal/10 py-3.5 last:border-b-0 sm:grid-cols-12 sm:gap-4"
                    >
                      <div className="sm:col-span-6">
                        <a
                          href={credit.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base leading-snug text-charcoal/75 underline decoration-charcoal/20 underline-offset-2 transition-colors hover:text-crimson"
                        >
                          {credit.title}
                        </a>
                        <p className="mt-0.5 text-sm text-charcoal/60">
                          {credit.creator} · {credit.source}
                        </p>
                      </div>
                      <p className="text-sm text-charcoal/65 sm:col-span-3">
                        {credit.license}
                      </p>
                      <a
                        href={credit.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-charcoal/60 transition-colors hover:text-crimson sm:col-span-2 sm:justify-end"
                      >
                        Source
                        <ExternalLink aria-hidden="true" className="h-3 w-3" />
                      </a>
                    </div>
                  ))}
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/65">
                  Images have been cropped, colour-graded and compressed for layout.
                  Attribution is to the original creator and source. Where a licence
                  requires share-alike, the adapted image remains illustrative
                  demonstration content and is not offered for reuse.
                </p>
              </div>
              <div className="mt-14">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-charcoal/20 pb-3">
                  <h3 className="text-sm text-charcoal/60">
                    License reference
                  </h3>
                  <p className="text-sm text-charcoal/60">
                    {licenses.length} common licenses
                  </p>
                </div>
                <dl className="divide-y divide-charcoal/10">
                  {licenses.map((license) => (
                    <div
                      key={license.code}
                      className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="font-display text-lg font-medium tracking-[-0.02em] text-charcoal sm:col-span-3">
                        {license.code}
                      </dt>
                      <dd className="text-base leading-relaxed text-charcoal/65 sm:col-span-4">
                        {license.name}
                      </dd>
                      <dd className="text-base leading-relaxed text-body sm:col-span-5">
                        {license.requirement}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-14 grid gap-8 border-t border-charcoal/15 pt-8 sm:grid-cols-2">
                <div>
                  <p className="mt-3 text-base leading-relaxed text-body">
                    Images are cropped, resized and compressed for layout, which
                    is why file-level records are referenced rather than
                    reproduced here. Where a license requires attribution,
                    credit belongs to the original author and collection.
                  </p>
                </div>
                <div>
                  <p className="mt-3 text-base leading-relaxed text-body">
                    If an attribution on this demonstration is incomplete or
                    incorrect, contact the company and it can be corrected.
                  </p>
                  <div className="mt-4">
                    <ButtonLink href="/contact" variant="dark" size="md">
                      Contact the company
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
