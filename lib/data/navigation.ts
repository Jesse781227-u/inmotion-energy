import type { NavItem } from "@/lib/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    description: "The company, its philosophy and its commitments.",
    children: [
      { label: "Company history", href: "/history", description: "The company today and the industry it works in." },
      { label: "Leadership", href: "/leadership", description: "Who decides, who checks and what is recorded." },
      { label: "Health and safety", href: "/hse", description: "How work is planned, controlled and stopped." },
      { label: "Sustainability", href: "/sustainability", description: "Emissions, communities and Nigerian content." },
      { label: "Careers", href: "/careers", description: "Disciplines, hiring and registering interest." },
    ],
  },
  {
    label: "What We Do",
    href: "/what-we-do",
    description: "Three connected areas of energy expertise.",
    children: [
      {
        label: "Asset Development",
        href: "/what-we-do/asset-development",
        description: "Moving resources from concept to coordinated development.",
      },
      {
        label: "Exploration",
        href: "/what-we-do/exploration",
        description: "Evaluation, subsurface insight and exploration support.",
      },
      {
        label: "Oil & Gas Services",
        href: "/what-we-do/oil-and-gas-services",
        description: "Field, technical and operational service delivery.",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Equipment", href: "/equipment" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Company history", href: "/history" },
      { label: "Leadership", href: "/leadership" },
      { label: "Health and safety", href: "/hse" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
      { label: "Projects", href: "/projects" },
      { label: "Insights", href: "/insights" },
      { label: "News", href: "/news" },
    ],
  },
  {
    title: "What we do",
    links: [
      { label: "Asset Development", href: "/what-we-do/asset-development" },
      { label: "Exploration", href: "/what-we-do/exploration" },
      { label: "Oil & Gas Services", href: "/what-we-do/oil-and-gas-services" },
      { label: "Equipment Catalogue", href: "/equipment" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "Enquiries",
    links: [
      { label: "Request a Consultation", href: "/consultation" },
      { label: "Contact", href: "/contact" },
      { label: "Equipment Enquiry", href: "/equipment/quote" },
      { label: "Suppliers", href: "/suppliers" },
      { label: "Questions", href: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Credits", href: "/credits" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
