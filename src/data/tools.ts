export type ToolId = "tricone" | "tree" | "esp";

export type ToolPart = {
  /** Matches a mesh name in the procedural assembly or the production .glb */
  mesh: string;
  title: string;
  description: string;
  specs: [string, string][];
};

export type Tool = {
  id: ToolId;
  name: string;
  summary: string;
  /** Set to a file in /public/models once a Draco-compressed model exists. */
  model: string | null;
  parts: ToolPart[];
};

export const tools: Tool[] = [
  {
    id: "tricone",
    name: "Tricone drill bit",
    summary: "Three rolling cones crush the rock while jets of mud carry the cuttings away.",
    model: null,
    parts: [
      { mesh: "cone_0", title: "Rolling cone", description: "Turns on its own journal as the string rotates, loading each insert in turn.", specs: [["Cutting structure", "Tungsten carbide inserts"], ["Cones per bit", "3"]] },
      { mesh: "bearing_1", title: "Journal bearing", description: "Carries the weight on bit between the leg and the cone.", specs: [["Type", "Friction bearing"], ["Lubrication", "Sealed grease"]] },
      { mesh: "seal_2", title: "Seal ring", description: "Keeps drilling fluid out of the bearing.", specs: [["Type", "Elastomer ring"]] },
      { mesh: "nozzle_0", title: "Jet nozzle", description: "Directs drilling fluid at the hole bottom to lift cuttings.", specs: [["Material", "Tungsten carbide"], ["Fit", "Replaceable"]] },
      { mesh: "pin", title: "Pin connection", description: "Tapered thread that joins the bit to the drill string.", specs: [["Thread", "API regular"]] },
    ],
  },
  {
    id: "tree",
    name: "Subsea Christmas tree",
    summary: "The valves that control a subsea well, stacked on its wellhead.",
    model: null,
    parts: [
      { mesh: "connector", title: "Wellhead connector", description: "Locks the tree to the wellhead and seals against well pressure.", specs: [["Actuation", "Hydraulic"], ["Seal", "Metal to metal"]] },
      { mesh: "block", title: "Master valve block", description: "Forged body holding the production and annulus master valves.", specs: [["Construction", "Single forging"], ["Valve type", "Gate, fail-safe closed"]] },
      { mesh: "wing", title: "Production wing", description: "Routes flow from the bore towards the choke and flowline.", specs: [["Valve type", "Gate, fail-safe closed"]] },
      { mesh: "choke", title: "Choke", description: "Sets the production rate by restricting the flow.", specs: [["Control", "Hydraulic stepping"], ["Retrieval", "By ROV"]] },
      { mesh: "cap", title: "Tree cap", description: "Closes the top of the bore between interventions.", specs: [["Retrieval", "By ROV"]] },
    ],
  },
  {
    id: "esp",
    name: "Downhole ESP pump",
    summary: "An electric pump at the bottom of the well that lifts oil the reservoir can no longer push.",
    model: null,
    parts: [
      { mesh: "head", title: "Discharge head", description: "Connects the pump to the production tubing.", specs: [["Connection", "Tubing thread"]] },
      { mesh: "impeller_2", title: "Impeller", description: "Adds velocity to the fluid; each diffuser turns it into pressure.", specs: [["Type", "Mixed flow"], ["Stages", "Stacked to the required head"]] },
      { mesh: "intake", title: "Intake", description: "Ports that let well fluid into the first stage.", specs: [["Option", "Gas separator"]] },
      { mesh: "protector", title: "Seal section", description: "Balances pressure and keeps well fluid out of the motor.", specs: [["Fill", "Dielectric oil"]] },
      { mesh: "motor", title: "Motor", description: "Two-pole induction motor, cooled by the fluid passing it.", specs: [["Supply", "Three phase, variable speed"]] },
    ],
  },
];

export const getTool = (id: ToolId) => tools.find((tool) => tool.id === id)!;
