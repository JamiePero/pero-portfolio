import { projects } from "../data/projects";
import { ClientSites, ClientSitesNote } from "./ClientSites";
import { ProjectCaseStudy } from "./ProjectCaseStudy";
import { SectionHeading } from "./SectionHeading";
import { SmartBinSection } from "./SmartBinSection";

export function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 py-16 md:py-20">
      <div className="section-shell">
        <SectionHeading
          title="Selected work"
          lead="Explore my work on internet access, mobile data and waste collection in Ghana."
        />

        <div className="mt-16 md:mt-20">
          {projects.map((project) => (
            <ProjectCaseStudy
              key={project.id}
              project={project}
              // Jexi is the only one with a model to show, so it's the only one
              // that gets the viewer. Everything inside it is gated and lazy,
              // so this costs nothing for visitors who never reach it.
              extra={project.id === "jexi" ? <SmartBinSection /> : undefined}
            />
          ))}
        </div>

        <ClientSites />
        <ClientSitesNote />
      </div>
    </section>
  );
}
