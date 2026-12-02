import type { EquipmentProduct } from "@/lib/types";

export const equipment: EquipmentProduct[] = [
  {
    slug: "trunnion-mounted-ball-valve",
    name: "Trunnion-Mounted Ball Valve",
    category: "Flow Control",
    manufacturer: "Meridian Flow Systems",
    model: "MFV-24T",
    summary:
      "A heavy-duty trunnion ball valve for high-pressure isolation on oil and gas gathering and transmission lines.",
    description:
      "The MFV-24T is an illustrative trunnion-mounted ball valve designed for reliable isolation duty in high-pressure hydrocarbon service. The trunnion support reduces operating torque at larger sizes, while the double-block-and-bleed configuration supports safe maintenance isolation. Supplied with a gear operator as standard and available with pneumatic or electric actuation.",
    image: "/images/equipment-photo-valve.jpg",
    imageAlt: "Large grey trunnion-mounted ball valve with a gear operator, standing in a workshop.",
    photo: { shows: "Trunnion-mounted ball valve", by: "Heather Smith", license: "CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Ball-valve--The-Alloy-Valve-Stockist-A105N.JPG" },
    highlights: [
      "Double block and bleed",
      "Fire-safe seat design",
      "Gear or actuated operation",
      "Suitable for high-pressure gas service",
    ],
    specs: [
      { label: "Nominal size", value: "2\" – 24\"" },
      { label: "Pressure class", value: "ANSI 150 – 2500" },
      { label: "Body material", value: "Carbon steel (ASTM A216 WCB)" },
      { label: "Seat material", value: "PTFE / PEEK / metal seated" },
      { label: "Temperature range", value: "-29°C to +200°C" },
      { label: "End connection", value: "RF, RTJ or welded" },
      { label: "Operator", value: "Gear, pneumatic or electric" },
    ],
    datasheet: "/documents/equipment/mfv-24t-datasheet.pdf",
    featured: true,
    demo: true,
  },
  {
    slug: "cryogenic-gate-valve",
    name: "Cryogenic Gate Valve",
    category: "Flow Control",
    manufacturer: "Northgate Valve Works",
    model: "NGW-CG12",
    summary:
      "A low-temperature gate valve for LNG and cryogenic process isolation, with an extended bonnet and cold-service sealing.",
    description:
      "The NGW-CG12 is an illustrative cryogenic gate valve engineered for isolation in LNG and low-temperature process service. Its extended bonnet keeps the stem packing away from the cold zone, while the stainless-steel body and cryogenic-tested seat arrangement support reliable sealing through thermal cycling.",
    image: "/images/equipment-photo-gate.jpg",
    imageAlt: "Stainless-steel flanged gate valve with a blue handwheel.",
    photo: { shows: "Stainless-steel gate valve without an extended bonnet", by: "Heather Smith", license: "CC BY 3.0", href: "https://commons.wikimedia.org/wiki/File:Valve.jpg", change: "background extended at the sides" },
    highlights: [
      "Cryogenic tested to -196°C",
      "Extended bonnet design",
      "Stainless steel construction",
      "Anti-static and fire-safe options",
    ],
    specs: [
      { label: "Nominal size", value: "1\" – 12\"" },
      { label: "Pressure class", value: "ANSI 150 – 900" },
      { label: "Body material", value: "CF8M stainless steel" },
      { label: "Temperature range", value: "-196°C to +65°C" },
      { label: "End connection", value: "Flanged RF / RTJ" },
      { label: "Operator", value: "Handwheel, gear or actuator" },
      { label: "Testing", value: "BS 6364 cryogenic testing" },
    ],
    datasheet: "/documents/equipment/ngw-cg12-datasheet.pdf",
    featured: false,
    demo: true,
  },
  {
    slug: "api-610-centrifugal-pump",
    name: "API 610 Centrifugal Pump",
    category: "Rotating Equipment",
    manufacturer: "Helix Rotating Equipment",
    model: "HRX-350",
    summary:
      "A single-stage, end-suction process pump for hydrocarbon transfer, produced-water and utility duties.",
    description:
      "The HRX-350 is an illustrative API 610 OH2 process pump built for continuous duty in refinery and production service. The back pull-out design supports maintenance without disturbing pipework, and the hydraulic range covers a broad set of transfer and circulation duties. Available with mechanical seal or API plan arrangements.",
    image: "/images/equipment-photo-pump.jpg",
    imageAlt: "Green end-suction centrifugal pump coupled to an electric motor on a baseplate.",
    photo: { shows: "End-suction centrifugal pump", by: "Bitjungle", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Centrifugal_pumps.jpg" },
    highlights: [
      "API 610 OH2 configuration",
      "Back pull-out maintenance",
      "Broad hydraulic coverage",
      "Mechanical seal options",
    ],
    specs: [
      { label: "Flow range", value: "120 – 650 m³/h" },
      { label: "Head range", value: "60 – 280 m" },
      { label: "Design pressure", value: "Up to 40 bar" },
      { label: "Temperature range", value: "-29°C to +200°C" },
      { label: "Speed", value: "Up to 3,600 rpm" },
      { label: "Casing material", value: "Carbon steel / duplex options" },
      { label: "Standard", value: "API 610 / ISO 13709" },
    ],
    datasheet: "/documents/equipment/hrx-350-datasheet.pdf",
    featured: true,
    demo: true,
  },
  {
    slug: "reciprocating-gas-compressor",
    name: "Reciprocating Gas Compressor",
    category: "Rotating Equipment",
    manufacturer: "Axion Compression",
    model: "AC-900",
    summary:
      "A packaged two-stage reciprocating compressor for gas gathering, boosting and process duty.",
    description:
      "The AC-900 is an illustrative packaged reciprocating compressor designed for gas gathering and process boosting applications. The two-stage cylinder arrangement supports higher pressure ratios, while the skid-mounted package integrates lubrication, cooling and control systems for simplified site installation.",
    image: "/images/equipment-photo-compressor.jpg",
    imageAlt: "Skid-mounted compressor packages with coolers and motors in a factory hall.",
    photo: { shows: "Compressor packages being assembled", by: "RG72", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Fabriko_de_Sichuan_Jinxing_Compressor_Manufacturing_Co.,_Ltd_18.jpg" },
    highlights: [
      "Two-stage compression",
      "Skid-mounted package",
      "Integrated control and lubrication",
      "Low-maintenance valve design",
    ],
    specs: [
      { label: "Capacity", value: "0.8 – 4.5 MMscfd" },
      { label: "Discharge pressure", value: "Up to 100 barg" },
      { label: "Stages", value: "Two" },
      { label: "Driver", value: "Electric motor or gas engine" },
      { label: "Cooling", value: "Air or water cooled" },
      { label: "Control", value: "PLC with local HMI" },
      { label: "Standard", value: "API 618" },
    ],
    datasheet: "/documents/equipment/ac-900-datasheet.pdf",
    featured: false,
    demo: true,
  },
  {
    slug: "compact-wellhead-system",
    name: "Compact Wellhead System",
    category: "Drilling & Wellhead",
    manufacturer: "Strata Wellhead Technologies",
    model: "SW-10K",
    summary:
      "A modular 10,000 psi wellhead system for onshore and shallow-water completions.",
    description:
      "The SW-10K is an illustrative modular wellhead system designed to reduce installation time while maintaining a full pressure envelope. The compact stack-up supports multiple casing strings and is available with a range of hanger and seal configurations for conventional completions.",
    image: "/images/equipment-photo-wellhead.jpg",
    imageAlt: "White wellhead and valve tree with a service platform beside it.",
    photo: { shows: "Wellhead and tree", by: "HartmannValves", license: "CC BY 3.0", href: "https://commons.wikimedia.org/wiki/File:Wellhead_Bohrlochkopf.JPG" },
    highlights: [
      "10,000 psi pressure rating",
      "Modular stack-up",
      "Multiple casing hanger options",
      "Metal-to-metal sealing",
    ],
    specs: [
      { label: "Working pressure", value: "10,000 psi" },
      { label: "Temperature class", value: "P – U" },
      { label: "Material class", value: "DD / EE available" },
      { label: "Casing sizes", value: "13⅜\" / 9⅝\" / 7\"" },
      { label: "Seal type", value: "Metal-to-metal" },
      { label: "Standard", value: "API 6A / API 11D1" },
      { label: "Service", value: "Sweet / sour (trim options)" },
    ],
    datasheet: "/documents/equipment/sw-10k-datasheet.pdf",
    featured: true,
    demo: true,
  },
  {
    slug: "pdc-drill-bit",
    name: "PDC Drill Bit",
    category: "Drilling & Wellhead",
    manufacturer: "TerraBit Tools",
    model: "TB-813",
    summary:
      "An eight-blade PDC bit for directional drilling in medium-hard sedimentary formations.",
    description:
      "The TB-813 is an illustrative polycrystalline diamond compact bit intended for directional and horizontal sections in medium-hard formations. The eight-blade layout balances cutting efficiency with cleaning, while replaceable nozzles support hydraulic optimisation for different mud programmes.",
    image: "/images/equipment-photo-bit.jpg",
    imageAlt: "PDC drill bit with polished cutters set along curved blades.",
    photo: { shows: "PDC drill bit", by: "Geolina163", license: "CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:PDC-Meissel_1.jpg" },
    highlights: [
      "Eight-blade PDC layout",
      "Directional and horizontal drilling",
      "Replaceable nozzles",
      "Optimised for medium-hard formations",
    ],
    specs: [
      { label: "Bit size", value: "8½\"" },
      { label: "Blades", value: "8" },
      { label: "Cutter type", value: "16 mm PDC" },
      { label: "Body material", value: "Matrix or steel" },
      { label: "Connection", value: "4½\" API REG" },
      { label: "Nozzles", value: "Replaceable, 6 positions" },
      { label: "Application", value: "Directional / horizontal" },
    ],
    datasheet: "/documents/equipment/tb-813-datasheet.pdf",
    featured: false,
    demo: true,
  },
  {
    slug: "high-pressure-pipe-spool",
    name: "High-Pressure Pipe Spool",
    category: "Pipeline & Fittings",
    manufacturer: "Kestrel Fabrication",
    model: "KPS-16",
    summary:
      "Fabricated carbon-steel spools for high-pressure gathering, test and process pipework.",
    description:
      "The KPS-16 is an illustrative fabricated pipe spool range for high-pressure gathering and process service. Each spool is produced from traceable line pipe with controlled welding, dimensional verification and hydrostatic testing before dispatch. Custom spool configurations are available to project isometrics.",
    image: "/images/equipment-photo-spool.jpg",
    imageAlt: "Flanged steel pipe spools with bolted joints and a branch, lying in a yard.",
    photo: { shows: "Flanged pipe spools", by: "Dominicus Johannes Bergsma", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Baggerwerkzaamheden_op_de_Langwarder_Wielen_(in_2018)_08.jpg" },
    highlights: [
      "Project-specific fabrication",
      "Traceable line pipe",
      "Hydrostatic testing",
      "Custom coating options",
    ],
    specs: [
      { label: "Size range", value: "2\" – 24\"" },
      { label: "Pressure rating", value: "Up to 1,500 lb" },
      { label: "Material", value: "ASTM A106 / API 5L" },
      { label: "Wall thickness", value: "SCH 40 – XXS" },
      { label: "Testing", value: "Hydrostatic / NDT" },
      { label: "Coating", value: "3LPE / FBE / paint" },
      { label: "Fabrication", value: "ASME B31.3 / B31.8" },
    ],
    datasheet: "/documents/equipment/kps-16-datasheet.pdf",
    featured: false,
    demo: true,
  },
  {
    slug: "insulated-flowline",
    name: "Insulated Flowline",
    category: "Pipeline & Fittings",
    manufacturer: "Kestrel Fabrication",
    model: "KIF-12",
    summary:
      "Thermally insulated flowline sections for waxy crude, high-viscosity and temperature-sensitive service.",
    description:
      "The KIF-12 is an illustrative insulated flowline system for temperature-sensitive hydrocarbon service. A polyurethane foam layer and outer jacket reduce heat loss along the line, supporting flow assurance in waxy crude and high-pour-point applications.",
    image: "/images/equipment-photo-flowline.jpg",
    imageAlt: "Stack of steel pipes with yellow foam insulation, black jackets and red end caps.",
    photo: { shows: "Pre-insulated steel pipe", by: "Mike1024", license: "Public domain", href: "https://commons.wikimedia.org/wiki/File:Pre-installation_insulated_underground_pipes_for_district_heating.jpg" },
    highlights: [
      "Polyurethane insulation",
      "Flow assurance support",
      "UV-resistant outer jacket",
      "Field joint kits available",
    ],
    specs: [
      { label: "Size range", value: "4\" – 12\"" },
      { label: "Insulation", value: "Polyurethane foam" },
      { label: "Outer jacket", value: "HDPE" },
      { label: "Service temperature", value: "Up to 120°C" },
      { label: "Thermal conductivity", value: "≤ 0.033 W/m·K" },
      { label: "End configuration", value: "Bare ends for field welding" },
      { label: "Application", value: "Waxy crude / flow assurance" },
    ],
    datasheet: "/documents/equipment/kif-12-datasheet.pdf",
    featured: false,
    demo: true,
  },
  {
    slug: "digital-pressure-transmitter",
    name: "Digital Pressure Transmitter",
    category: "Instrumentation",
    manufacturer: "Vantage Instruments",
    model: "VTX-500",
    summary:
      "A high-accuracy pressure transmitter for process measurement and safety-critical monitoring.",
    description:
      "The VTX-500 is an illustrative digital pressure transmitter for process and safety applications. The stainless-steel sensor module provides stable measurement across a wide temperature range, with HART digital communication and local display options for field verification.",
    image: "/images/equipment-photo-transmitter.jpg",
    imageAlt: "Pressure transmitter with a round display window.",
    photo: { shows: "Pressure transmitter", by: "Bitjungle", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Pressure_transmitter_with_LCD_display.jpg" },
    highlights: [
      "High accuracy",
      "HART communication",
      "Local display option",
      "Hazardous-area certification options",
    ],
    specs: [
      { label: "Pressure range", value: "0 – 700 bar" },
      { label: "Accuracy", value: "±0.075% span" },
      { label: "Output", value: "4–20 mA + HART" },
      { label: "Process connection", value: "¼\" – ½\" NPT" },
      { label: "Wetted material", value: "316L stainless steel" },
      { label: "Enclosure", value: "IP66 / IP67" },
      { label: "Certification", value: "ATEX / IECEx options" },
    ],
    datasheet: "/documents/equipment/vtx-500-datasheet.pdf",
    featured: false,
    demo: true,
  },
  {
    slug: "containerised-diesel-generator",
    name: "Containerised Diesel Generator",
    category: "Power Generation",
    manufacturer: "VoltEdge Power",
    model: "VE-500",
    summary:
      "A 500 kVA containerised generator for remote sites, camps and critical backup power.",
    description:
      "The VE-500 is an illustrative 500 kVA containerised diesel generator designed for remote and critical power applications. The acoustic enclosure, integrated fuel tank and control panel allow rapid deployment, while the paralleling option supports larger site requirements.",
    image: "/images/equipment-photo-generator.jpg",
    imageAlt: "Diesel generator built into a shipping container, with its control panel open.",
    photo: { shows: "Containerised diesel generator", by: "Reise Reise", license: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Caterpillar_3456E_Container_Generator.jpg" },
    highlights: [
      "500 kVA prime rating",
      "Acoustic container",
      "Integrated fuel tank",
      "Parallel operation option",
    ],
    specs: [
      { label: "Prime rating", value: "500 kVA / 400 kW" },
      { label: "Voltage", value: "400 V / 50 Hz" },
      { label: "Engine", value: "6-cylinder turbo diesel" },
      { label: "Fuel tank", value: "1,000 L integrated" },
      { label: "Noise level", value: "≤ 75 dB(A) at 7 m" },
      { label: "Enclosure", value: "ISO container, acoustic" },
      { label: "Control", value: "Auto mains failure / parallel" },
    ],
    datasheet: "/documents/equipment/ve-500-datasheet.pdf",
    featured: true,
    demo: true,
  },
];

export const equipmentCategories = [
  "All",
  "Flow Control",
  "Rotating Equipment",
  "Drilling & Wellhead",
  "Pipeline & Fittings",
  "Instrumentation",
  "Power Generation",
] as const;

export const equipmentSortOptions = [
  { value: "featured", label: "Featured first" },
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "category", label: "Category" },
] as const;

export function getEquipment(slug: string) {
  return equipment.find((item) => item.slug === slug);
}

export function getRelatedEquipment(slug: string, limit = 3) {
  const item = getEquipment(slug);
  if (!item) return [];
  return equipment
    .filter((candidate) => candidate.slug !== slug)
    .sort((a, b) => {
      const aSame = a.category === item.category ? 0 : 1;
      const bSame = b.category === item.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, limit);
}
