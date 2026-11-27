import { projects } from "@/data/portfolio";
import { SHELL } from "@/lib/cx";
import { FlowDiagram } from "./FlowDiagram";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "./SectionHeader";
import { Telemetry } from "./Telemetry";

/** [01] SYSTEMS: the 2x2 project grid, followed directly by the live GitHub telemetry strip. */
export function Systems() {
  return (
    <section id="systems" aria-labelledby="systems-title" className="scroll-mt-14 border-b border-line">
      <div className={SHELL}>
        <SectionHeader
          id="systems-title"
          index="01"
          label="SYSTEMS"
          title="Four systems, from kernel queues to production ERP."
          kicker="Each card routes to the live deployment when one exists, otherwise to source. Open the flow to see how data moves through it."
        />
        <div className="hairline-grid grid-cols-1 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} flow={<FlowDiagram nodes={p.flow} id={`flow-${p.slug}`} />} />
          ))}
        </div>
        <Telemetry />
      </div>
    </section>
  );
}
