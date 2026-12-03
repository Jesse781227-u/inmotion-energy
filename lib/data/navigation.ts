import type { NavItem } from "@/lib/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    description: "The company and its commitments.",
    children: [
      { label: "Sustainability", href: "/sustainability", description: "Safety, environment, communities and local content." },
      { label: "Careers", href: "/careers", description: "Teams and openings." },
    ],
  },
  {
    label: "What We Do",
    href: "/what-we-do",
    description: "Four areas of oil and gas work.",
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
        label: "Operation & Maintenance",
        href: "/what-we-do/operation-and-maintenance",
        description: "Running and maintaining oil and gas assets.",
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
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
      { label: "Projects", href: "/projects" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "What we do",
    links: [
      { label: "Asset Development", href: "/what-we-do/asset-development" },
      { label: "Exploration", href: "/what-we-do/exploration" },
      { label: "Operation & Maintenance", href: "/what-we-do/operation-and-maintenance" },
      { label: "Oil & Gas Services", href: "/what-we-do/oil-and-gas-services" },
      { label: "Equipment Catalogue", href: "/equipment" },
    ],
  },
  {
    title: "Enquiries",
    links: [
      { label: "Request a Consultation", href: "/consultation" },
      { label: "Contact", href: "/contact" },
      { label: "Equipment Enquiry", href: "/equipment/quote" },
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
