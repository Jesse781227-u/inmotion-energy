import type { MetadataRoute } from "next";
import { projects } from "@/lib/data/projects";
import { equipment } from "@/lib/data/equipment";
import { articles } from "@/lib/data/articles";
import { news } from "@/lib/data/news";

const base = "https://inmotionenergy.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/history",
    "/leadership",
    "/hse",
    "/sustainability",
    "/careers",
    "/suppliers",
    "/faq",
    "/privacy",
    "/terms",
    "/what-we-do",
    "/what-we-do/asset-development",
    "/what-we-do/exploration",
    "/what-we-do/oil-and-gas-services",
    "/projects",
    "/equipment",
    "/insights",
    "/news",
    "/resources",
    "/consultation",
    "/contact",
    "/credits",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  return [
    ...staticRoutes,
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...equipment.map((product) => ({
      url: `${base}/equipment/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((article) => ({
      url: `${base}/insights/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...news.map((item) => ({
      url: `${base}/news/${item.slug}`,
      lastModified: new Date(item.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
