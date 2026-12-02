import type { Project } from "@/lib/types";

const sections = [
  { id: "scope", label: "Scope of work" },
  { id: "services", label: "Services" },
  { id: "outcomes", label: "Outcomes" },
  { id: "gallery", label: "Gallery" },
];

export function ProjectSidebar({ project }: { project: Project }) {
  return (
    <aside className="lg:sticky lg:top-[calc(84px+2rem)]">
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">Illustrative project facts</caption>
        <tbody>
          {project.facts.map((fact) => (
            <tr key={fact.label} className="border-b border-bone/10">
              <th
                scope="row"
                className="w-[40%] py-3 pr-3 align-top text-sm font-normal leading-relaxed text-bone/60"
              >
                {fact.label}
              </th>
              <td className="py-3 text-base leading-snug text-bone/70">
                {fact.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <nav aria-label="Case study sections" className="mt-7">
        <ol className="mt-3">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="group flex items-center justify-between gap-3 border-b border-bone/10 py-2.5 text-sm text-bone/65 transition-colors duration-300 hover:text-orange"
              >
                <span className="flex items-baseline gap-3">
                  
                  {section.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}

