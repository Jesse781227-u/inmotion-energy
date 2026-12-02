import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBusinessArea } from "@/lib/data/services";
import { BusinessAreaPage } from "@/components/corporate/business-area-page";

const area = getBusinessArea("asset-development");

export const metadata: Metadata = {
  title: {
    absolute: area?.seo.title ?? "Asset Development | Inmotion Energy Limited",
  },
  description:
    area?.seo.description ??
    "Integrated oil and gas asset development: development planning, facilities integration, project coordination and operations readiness.",
  alternates: { canonical: "/what-we-do/asset-development" },
};

export default function AssetDevelopmentPage() {
  if (!area) notFound();
  return <BusinessAreaPage area={area} />;
}
