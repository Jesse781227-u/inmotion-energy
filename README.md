# Inmotion Energy — Immersive Corporate Website

A frontend-complete demonstration website for **Inmotion Energy Limited**, a Nigerian oil & gas company with business areas in asset development, exploration and oil & gas services.

The experience combines original real-time 3D, cinematic footage, editorial photography, scroll choreography and a functional equipment catalogue with a quotation enquiry workflow. There is no production backend, CMS, database, checkout or payment integration.

---

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production build:

```bash
npm run build
npm start
```

Requires Node.js 20.9+ (developed on Node 24).

---

## What is implemented

### Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage: scroll-driven 3D descent from platform to seabed, company film, process, sideways project gallery, insights, consultation CTA |
| `/about` | Company overview, vision and mission, values, operating philosophy, HSE, governance, profile download |
| `/history` | Company today and public industry timeline |
| `/leadership`, `/hse`, `/sustainability`, `/suppliers` | Company statements (illustrative) |
| `/careers` | Disciplines, hiring, local-only interest form |
| `/faq`, `/privacy`, `/terms` | Questions, privacy and terms |
| `/what-we-do` | Overview of the three business areas |
| `/what-we-do/asset-development` | Asset development page |
| `/what-we-do/exploration` | Exploration page |
| `/what-we-do/oil-and-gas-services` | Oil & gas services page |
| `/projects` | Filterable illustrative case-study portfolio |
| `/projects/[slug]` | Full case-study template |
| `/equipment` | Searchable, filterable, sortable equipment catalogue |
| `/equipment/[slug]` | Product detail with a photograph, specifications, datasheet generation, related equipment |
| `/equipment/quote` | Multi-product quotation enquiry workflow |
| `/insights` | Searchable editorial index with category filters |
| `/insights/[slug]` | Long-form article template with share controls |
| `/news` | Demonstration newsroom |
| `/news/[slug]` | Announcement detail |
| `/resources` | Document library with browser-generated PDFs |
| `/consultation` | Structured business enquiry form |
| `/contact` | Office details, illustrative location diagram, contact form |
| `/credits` | Photography, footage and licence credits |
| `/documents/*.pdf` | Static demonstration documents generated for the build |

### Interaction and media

- **3D**: one React Three Fiber scene on the homepage, from the platform down to the seabed. It renders only while visible. Reduced-motion visitors and browsers without WebGL get an image.
- **Motion**: Motion (framer-motion) for scroll-linked scenes, reveals, filtering and page transitions; Lenis for smooth scrolling.
- **Video**: muted footage that plays only while on screen; poster under reduced motion.
- **Equipment enquiry**: add products to a browser-local enquiry list, edit quantities, complete a validated quotation form and receive a demo confirmation with a local reference. No email is sent.
- **PDF generation**: corporate resources and equipment datasheets are generated in the browser with jsPDF and clearly marked as illustrative.
- **Forms**: native validation helpers, accessible error messages, focus management and simulated submission states. Enquiries are stored in `localStorage` only so the confirmation statement is accurate.

### Quality

- Responsive at mobile, tablet and desktop breakpoints; no horizontal overflow.
- Reduced-motion alternatives, keyboard focus states, skip link, semantic landmarks, labelled fields and `aria-live` confirmation.
- Local image optimisation through `next/image`; local fonts via Fontsource.
- Per-page metadata, canonical URLs, sitemap, robots rules, Organization JSON-LD and Open Graph artwork.

---

## Project structure

```
app/                     App Router routes, metadata, sitemap, robots, 404/error
components/
  brand/                 Logo mark and wordmark
  cards/                 Project, equipment and article cards
  commercial/            Catalogue explorer, enquiry tray, product actions, quotation form
  contact/               Illustrative location diagram
  corporate/             Business-area and corporate page compositions
  editorial/             Article renderer, search explorer, share and download actions
  forms/                 Accessible form fields, demo success state
  home/                  Homepage sections and brand intro
  layout/                Header, mobile menu, footer, local time, back to top
  motion/                Reveal, text reveal, image reveal, page transition
  projects/              Project index and case-study compositions
  providers/             Motion, Lenis and enquiry-list providers
  three/                 3D scenes for inner pages
  ui/                    Buttons, sections, page hero, CTA, notices
lib/
  data/                  Centralised demonstration data and company facts
  download-document.ts   Client-side PDF generation
  demo-storage.ts        Browser-local demo submission store
  types.ts               Shared entity interfaces
  utils.ts               Formatting, validation and class utilities
public/
  images/                Optimised photography and product plates
  videos/                Compressed industrial footage
  documents/             Static demonstration PDFs
```

### Replacing demonstration content

All content is centralised under `lib/data/`:

- `company.ts` — verified company details and disclosure copy
- `navigation.ts` — primary and footer navigation
- `services.ts` — three business areas
- `projects.ts` — illustrative project portfolio
- `equipment.ts` — illustrative equipment catalogue
- `articles.ts` / `news.ts` — editorial demonstration content
- `resources.ts` — document library
- `credits.ts` — image and footage attribution

To connect a CMS or backend later, replace these modules with data-fetching functions that return the same TypeScript interfaces. Form handlers are isolated in `components/forms` and `components/commercial/quotation-form.tsx`; replace the `setTimeout` simulation and `saveDemoSubmission` calls with real API requests.

---

## Important disclosure

This is a frontend demonstration prepared for Inmotion Energy Limited.

- The company name, business areas, office address, telephone number and operating hours are supplied company information.
- Every project, equipment item, manufacturer, article, news item and downloadable document is illustrative demonstration content.
- No project, client relationship, certification, registration, management profile, operational statistic or commercial relationship is represented as real.
- The logo is a bespoke placeholder mark created for this concept, not a supplied brand asset.
- Enquiries are captured in the browser only. No email, server storage, CMS, payment or order is created.

The full disclosure is also rendered in the site footer and on relevant content pages.

---

## Asset credits

Photography is sourced from Wikimedia Commons, Rawpixel, StockSnap and NASA under CC0, public-domain, CC BY and CC BY-SA licences. Footage is from Wikimedia Commons (CC BY 3.0, CC BY-SA 3.0 NL, CC BY 4.0) and Mixkit (Mixkit Free License). File-level creator and licence credits are maintained at `/credits` and in `lib/data/credits.ts`.

If this concept is taken forward, confirm all licences against the intended production use and replace illustrative imagery with approved company photography.

## Homepage descent (`src/`)

One scroll from the platform to the seabed: `src/components/Experience.tsx` drives `src/components/canvas/` (Zone1Surface, Zone2Underwater, CameraController, SceneContainer). `Zone3Geology` and `Zone4Machinery` are kept but not mounted.

Models are in `public/models` (Draco), the sky is `public/hdr/marine_overcast.hdr`, and surface textures are in `public/textures`. Model authors are credited on `/credits`, which CC BY requires. Integrated and mobile GPUs get a lighter tier (lower resolution, SMAA instead of MSAA).
