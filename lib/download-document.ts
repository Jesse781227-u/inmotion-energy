import type { EquipmentProduct, ResourceDocument } from "@/lib/types";
import { company, equipmentDisclosure } from "@/lib/data/company";

type PdfSection = {
  heading?: string;
  body?: string;
  bullets?: string[];
  table?: { label: string; value: string }[];
};

export type PdfContent = {
  title: string;
  subtitle: string;
  meta?: string[];
  sections: PdfSection[];
  fileName: string;
};

const INK = [7, 11, 20] as const;
const BONE = [244, 241, 234] as const;
const ORANGE = [249, 115, 22] as const;
const CRIMSON = [225, 29, 72] as const;
const BODY = [51, 65, 85] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function downloadPdf(content: PdfContent) {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "pt", format: "a4", compress: true });
  const width = pdf.internal.pageSize.getWidth();
  const height = pdf.internal.pageSize.getHeight();
  const margin = 42;
  const contentWidth = width - margin * 2;
  let cursor = 0;

  const footer = () => {
    pdf.setFillColor(...INK);
    pdf.rect(0, height - 38, width, 38, "F");
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(6.5);
    pdf.setTextColor(...BONE);
    pdf.text("INMOTION ENERGY LIMITED", margin, height - 20);
    pdf.setTextColor(249, 115, 22);
    pdf.text("ILLUSTRATIVE DEMONSTRATION DOCUMENT", width / 2, height - 20, { align: "center" });
    pdf.setTextColor(...BONE);
    pdf.text(`PAGE ${pdf.getNumberOfPages()}`, width - margin, height - 20, { align: "right" });
  };

  const startPage = () => {
    pdf.setFillColor(...INK);
    pdf.rect(0, 0, width, 132, "F");
    pdf.setFillColor(...ORANGE);
    pdf.rect(0, 0, 7, 132, "F");
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.setTextColor(...BONE);
    pdf.text("INMOTION", margin, 38);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(6.5);
    pdf.setTextColor(180, 186, 196);
    pdf.text("ENERGY LIMITED  ·  ABUJA, NIGERIA", margin, 50);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(23);
    pdf.setTextColor(...BONE);
    const titleLines = pdf.splitTextToSize(content.title, contentWidth);
    pdf.text(titleLines, margin, 82);
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8.5);
    pdf.setTextColor(249, 145, 90);
    pdf.text(content.subtitle, margin, 112);
    cursor = 162;
  };

  startPage();

  if (content.meta?.length) {
    pdf.setFont("courier", "normal");
    pdf.setFontSize(7);
    pdf.setTextColor(...BODY);
    content.meta.forEach((item) => {
      pdf.text(item, margin, cursor);
      cursor += 13;
    });
    cursor += 10;
  }

  const ensureSpace = (needed: number) => {
    if (cursor + needed > height - 60) {
      footer();
      pdf.addPage();
      startPage();
    }
  };

  for (const section of content.sections) {
    if (section.heading) {
      ensureSpace(40);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(11);
      pdf.setTextColor(...CRIMSON);
      pdf.text(section.heading.toUpperCase(), margin, cursor);
      pdf.setDrawColor(225, 29, 72);
      pdf.setLineWidth(0.6);
      pdf.line(margin, cursor + 5, margin + 26, cursor + 5);
      cursor += 24;
    }

    if (section.body) {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8.8);
      pdf.setTextColor(...BODY);
      const lines = pdf.splitTextToSize(section.body, contentWidth);
      for (const line of lines) {
        ensureSpace(16);
        pdf.text(line, margin, cursor);
        cursor += 13;
      }
      cursor += 8;
    }

    if (section.bullets?.length) {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8.6);
      pdf.setTextColor(...BODY);
      for (const bullet of section.bullets) {
        ensureSpace(16);
        pdf.setFillColor(...ORANGE);
        pdf.rect(margin, cursor - 5, 3, 3, "F");
        const lines = pdf.splitTextToSize(bullet, contentWidth - 16);
        pdf.text(lines, margin + 12, cursor);
        cursor += lines.length * 13 + 3;
      }
      cursor += 8;
    }

    if (section.table?.length) {
      ensureSpace(20);
      pdf.setDrawColor(210, 214, 220);
      pdf.setLineWidth(0.5);
      section.table.forEach((row, index) => {
        ensureSpace(24);
        if (index % 2 === 0) {
          pdf.setFillColor(247, 247, 244);
          pdf.rect(margin, cursor - 10, contentWidth, 20, "F");
        }
        pdf.setFont("courier", "normal");
        pdf.setFontSize(7.4);
        pdf.setTextColor(90, 100, 115);
        pdf.text(row.label.toUpperCase(), margin + 6, cursor);
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(8.4);
        pdf.setTextColor(...BODY);
        pdf.text(String(row.value), margin + 175, cursor);
        cursor += 20;
      });
      cursor += 8;
    }
  }

  ensureSpace(70);
  pdf.setDrawColor(...ORANGE);
  pdf.setLineWidth(0.8);
  pdf.line(margin, cursor, width - margin, cursor);
  cursor += 16;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7.2);
  pdf.setTextColor(110, 118, 130);
  const disclosure = pdf.splitTextToSize(
    "This document is illustrative demonstration content generated in the browser for the Inmotion Energy website concept. It is not an official company record, an offer, a specification or a commercial commitment. Company name, address, telephone and operating hours are supplied information; all products, capabilities and projects shown are fictional.",
    contentWidth,
  );
  pdf.text(disclosure, margin, cursor);
  footer();

  pdf.save(content.fileName);
}

export function downloadResource(resource: ResourceDocument) {
  const baseMeta = [
    `CATEGORY: ${resource.category}`,
    `UPDATED: ${resource.updated}`,
    `STATUS: ${resource.demo ? "ILLUSTRATIVE DEMONSTRATION" : "APPROVED"}`,
  ];

  const bodies: Record<string, PdfSection[]> = {
    "corporate-profile": [
      {
        body: "Inmotion Energy Limited is a Nigerian oil and gas company with business areas spanning the development of oil & gas assets, exploration and oil & gas services.",
      },
      {
        heading: "Business areas",
        bullets: [
          "Development of oil & gas assets — development planning, facilities integration, project coordination and operations readiness.",
          "Exploration — geological and geophysical evaluation, prospect assessment, portfolio prioritisation and technical review.",
          "Oil & gas services — field operations support, asset integrity, equipment coordination, maintenance and HSE assurance.",
        ],
      },
      {
        heading: "Registered contact",
        table: [
          { label: "Company", value: company.name },
          { label: "Address", value: `${company.address.line1}, ${company.address.line2}, ${company.address.city} ${company.address.postalCode}, ${company.address.state}, ${company.address.country}` },
          { label: "Telephone", value: company.phone },
          { label: "Hours", value: "Mon–Thu 09:00–17:00 · Fri 09:00–15:00" },
        ],
      },
      {
        heading: "A note on this profile",
        body: "This corporate profile is a demonstration document. Management details, certifications, registrations and completed project records have not been supplied and are therefore not represented.",
      },
    ],
    "capability-statement": [
      {
        body: "This capability statement presents the illustrative service framework used across the Inmotion Energy demonstration website. It is intended to show how a future approved capability statement could be structured.",
      },
      {
        heading: "Asset development",
        bullets: [
          "Development screening and option framing",
          "Field development planning and concept selection",
          "Facilities and infrastructure integration",
          "Project coordination and operations readiness",
        ],
      },
      {
        heading: "Exploration",
        bullets: [
          "Basin, play and prospect screening",
          "Geological and geophysical evaluation",
          "Risk, volume and chance assessment",
          "Exploration portfolio prioritisation",
        ],
      },
      {
        heading: "Oil & gas services",
        bullets: [
          "Field operations and technical support",
          "Wellhead, pipeline and facilities integrity",
          "Equipment sourcing and logistics coordination",
          "Maintenance, turnarounds and HSE assurance",
        ],
      },
    ],
    "hse-policy-summary": [
      {
        body: "Safety, health and environmental performance is treated as a system designed into planning, mobilisation and supervision — not as a briefing added before work starts.",
      },
      {
        heading: "Principles",
        bullets: [
          "No activity is so urgent that it cannot be planned safely.",
          "Hazards are identified, assessed and controlled before mobilisation.",
          "Everyone has the authority to stop work when conditions change.",
          "Incidents and near misses are reported, investigated and learned from.",
          "Environmental impact is considered across the full scope of work.",
        ],
      },
      {
        heading: "Assurance",
        body: "This illustrative summary describes a proposed assurance approach: competent people, fit-for-purpose equipment, documented risk assessments, permit-to-work controls and traceable close-out. It is not a certified HSE policy.",
      },
    ],
    "asset-development-framework": [
      {
        body: "The framework below is a conceptual decision model for moving an oil and gas opportunity from screening through development planning and delivery.",
      },
      {
        heading: "01 — Frame",
        body: "Define the opportunity, available data, constraints and the decision the development must support.",
      },
      {
        heading: "02 — Plan",
        body: "Test development concepts, compare options and build an integrated plan with visible dependencies.",
      },
      {
        heading: "03 — Integrate",
        body: "Align subsurface, facilities, drilling, commercial and operational workstreams around one development case.",
      },
      {
        heading: "04 — Deliver",
        body: "Support execution through coordination, assurance, readiness planning and disciplined handover.",
      },
    ],
    "equipment-datasheet-pack": [
      {
        body: "This pack accompanies the illustrative equipment catalogue. It contains a summary of the demonstration equipment families and their technical scope.",
      },
      {
        heading: "Catalogue families",
        bullets: [
          "Flow control — trunnion ball valves and cryogenic gate valves",
          "Rotating equipment — API 610 process pumps and reciprocating compressors",
          "Drilling and wellhead — compact wellhead systems and PDC drill bits",
          "Pipeline and fittings — high-pressure spools and insulated flowlines",
          "Instrumentation — digital pressure transmitters",
          "Power generation — containerised diesel generators",
        ],
      },
      {
        heading: "Important",
        body: equipmentDisclosure,
      },
    ],
  };

  return downloadPdf({
    title: resource.title,
    subtitle: "INMOTION ENERGY LIMITED · DEMONSTRATION DOCUMENT",
    meta: baseMeta,
    sections: bodies[resource.slug] ?? [{ body: resource.description }],
    fileName: `${slugify(resource.title)}-inmotion-demo.pdf`,
  });
}

export function downloadDatasheet(product: EquipmentProduct) {
  return downloadPdf({
    title: product.name,
    subtitle: `${product.model} · ${product.category} · ILLUSTRATIVE DATASHEET`,
    meta: [
      `MANUFACTURER: ${product.manufacturer}`,
      `MODEL: ${product.model}`,
      `CATALOGUE STATUS: ${product.demo ? "ILLUSTRATIVE DEMONSTRATION" : "APPROVED"}`,
    ],
    sections: [
      { body: product.description },
      {
        heading: "Technical specifications",
        table: product.specs,
      },
      {
        heading: "Highlights",
        bullets: product.highlights,
      },
      {
        heading: "Important",
        body: equipmentDisclosure,
      },
    ],
    fileName: `${slugify(product.name)}-${product.model.toLowerCase()}-demo-datasheet.pdf`,
  });
}
