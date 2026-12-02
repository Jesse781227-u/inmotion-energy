import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBusinessArea } from "@/lib/data/services";
import { BusinessAreaPage } from "@/components/corporate/business-area-page";

const area = getBusinessArea("exploration");

export const metadata: Metadata = {
  title: {
    absolute: area?.seo.title ?? "Exploration | Inmotion Energy Limited",
  },
  description:
    area?.seo.description ??
    "Exploration evaluation and technical support: basin screening, geophysical interpretation, prospect assessment and portfolio prioritisation.",
  alternates: { canonical: "/what-we-do/exploration" },
};

export default function ExplorationPage() {
  if (!area) notFound();
  return <BusinessAreaPage area={area} />;
}
