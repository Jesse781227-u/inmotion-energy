import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBusinessArea } from "@/lib/data/services";
import { BusinessAreaPage } from "@/components/corporate/business-area-page";

const area = getBusinessArea("operation-and-maintenance");

export const metadata: Metadata = {
  title: {
    absolute: area?.seo.title ?? "Operation & Maintenance | Inmotion Energy Limited",
  },
  description:
    area?.seo.description ??
    "Operation and maintenance of oil and gas assets in Nigeria.",
  alternates: { canonical: "/what-we-do/operation-and-maintenance" },
};

export default function OperationAndMaintenancePage() {
  if (!area) notFound();
  return <BusinessAreaPage area={area} />;
}
