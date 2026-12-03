export type BusinessAreaSlug =
  | "asset-development"
  | "exploration"
  | "operation-and-maintenance"
  | "oil-and-gas-services";

export type ProjectCategory =
  | "Asset Development"
  | "Exploration"
  | "Operation & Maintenance"
  | "Oil & Gas Services";

export type EquipmentCategory =
  | "Flow Control"
  | "Rotating Equipment"
  | "Drilling & Wellhead"
  | "Pipeline & Fittings"
  | "Instrumentation"
  | "Power Generation";

export type ArticleCategory =
  | "Industry Insight"
  | "Asset Development"
  | "Exploration"
  | "Oilfield Services"
  | "Equipment & Technology"
  | "HSE";

export type NewsCategory =
  | "Company Announcement"
  | "Partnership"
  | "Event"
  | "Industry";

export interface CompanyProfile {
  name: string;
  shortName: string;
  legalName: string;
  tagline: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  phone: string;
  phoneHref: string;
  hours: { days: string; time: string }[];
  businessAreas: string[];
}

export interface Capability {
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface BusinessArea {
  slug: BusinessAreaSlug;
  index: string;
  title: string;
  shortTitle: string;
  strapline: string;
  summary: string;
  introduction: string[];
  image: string;
  imageAlt: string;
  focus: string[];
  capabilities: Capability[];
  process: ProcessStep[];
  principles: { title: string; description: string }[];
  relatedProjects: string[];
  seo: { title: string; description: string };
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  overview: string;
  summary: string;
  scope: string[];
  services: string[];
  outcomes: string[];
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  facts: { label: string; value: string }[];
  featured: boolean;
  demo: true;
}

export interface EquipmentSpec {
  label: string;
  value: string;
}

export interface ProductPhoto {
  /** The equipment in the photograph, which is of the same type but is not the product. */
  shows: string;
  by: string;
  license: string;
  href: string;
  /** How the photograph was altered; cropped unless stated. */
  change?: string;
}

export interface EquipmentProduct {
  slug: string;
  name: string;
  category: EquipmentCategory;
  manufacturer: string;
  model: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  specs: EquipmentSpec[];
  datasheet: string;
  photo: ProductPhoto;
  featured: boolean;
  demo: true;
}

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  date: string;
  readingTime: number;
  author: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  demo: true;
  content: ContentBlock[];
}

export interface NewsItem {
  slug: string;
  title: string;
  category: NewsCategory;
  excerpt: string;
  date: string;
  image: string;
  imageAlt: string;
  demo: true;
  content: ContentBlock[];
}

export interface ResourceDocument {
  slug: string;
  title: string;
  category:
    | "Corporate"
    | "Capability"
    | "Technical"
    | "HSE"
    | "Equipment";
  description: string;
  file: string;
  fileType: "PDF";
  fileSize: string;
  updated: string;
  demo: true;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface EnquiryLine {
  slug: string;
  name: string;
  quantity: string;
  note: string;
}
