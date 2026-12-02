import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBusinessArea } from "@/lib/data/services";
import { BusinessAreaPage } from "@/components/corporate/business-area-page";

const area = getBusinessArea("oil-and-gas-services");

export const metadata: Metadata = {
  title: {
    absolute: area?.seo.title ?? "Oil & Gas Services | Inmotion Energy Limited",
  },
  description:
    area?.seo.description ??
    "Oil and gas field services: operational support, asset integrity, equipment coordination, maintenance and HSE assurance.",
  alternates: { canonical: "/what-we-do/oil-and-gas-services" },
};

export default function OilAndGasServicesPage() {
  if (!area) notFound();
  return <BusinessAreaPage area={area} />;
}
