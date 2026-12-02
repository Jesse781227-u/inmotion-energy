import type { ResourceDocument } from "@/lib/types";

export const resources: ResourceDocument[] = [
  {
    slug: "corporate-profile",
    title: "Corporate Profile",
    category: "Corporate",
    description:
      "An illustrative overview of Inmotion Energy Limited, its business areas and operating approach.",
    file: "/documents/corporate-profile.pdf",
    fileType: "PDF",
    fileSize: "Generated on demand",
    updated: "November 2026",
    demo: true,
  },
  {
    slug: "capability-statement",
    title: "Capability Statement",
    category: "Capability",
    description:
      "A demonstration summary of the asset development, exploration and oil & gas services capability framework.",
    file: "/documents/capability-statement.pdf",
    fileType: "PDF",
    fileSize: "Generated on demand",
    updated: "November 2026",
    demo: true,
  },
  {
    slug: "hse-policy-summary",
    title: "HSE Policy Summary",
    category: "HSE",
    description:
      "An illustrative summary of the safety, health and environmental principles presented across the site.",
    file: "/documents/hse-policy-summary.pdf",
    fileType: "PDF",
    fileSize: "Generated on demand",
    updated: "October 2026",
    demo: true,
  },
  {
    slug: "asset-development-framework",
    title: "Asset Development Framework",
    category: "Technical",
    description:
      "A conceptual framework for moving an opportunity from screening through development planning and delivery.",
    file: "/documents/asset-development-framework.pdf",
    fileType: "PDF",
    fileSize: "Generated on demand",
    updated: "October 2026",
    demo: true,
  },
  {
    slug: "equipment-datasheet-pack",
    title: "Equipment Datasheet Pack",
    category: "Equipment",
    description:
      "Illustrative technical datasheets for the demonstration equipment catalogue. All specifications are fictional.",
    file: "/documents/equipment-datasheet-pack.pdf",
    fileType: "PDF",
    fileSize: "Generated on demand",
    updated: "November 2026",
    demo: true,
  },
];

export const resourceCategories = [
  "All",
  "Corporate",
  "Capability",
  "Technical",
  "HSE",
  "Equipment",
] as const;
