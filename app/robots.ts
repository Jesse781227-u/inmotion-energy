import type { MetadataRoute } from "next";
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/equipment/quote"],
    },
    sitemap: "https://inmotionenergy.example/sitemap.xml",
  };
}
