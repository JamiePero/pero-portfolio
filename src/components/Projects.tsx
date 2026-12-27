import { flashxUrl } from "../data/flashx";
import { projects } from "../data/projects";
import { ClientSites, ClientSitesNote } from "./ClientSites";
import { ProjectCaseStudy } from "./ProjectCaseStudy";
import { SectionHeading } from "./SectionHeading";
import { SmartBinSection } from "./SmartBinSection";

const covers: Record<string, string> = {
  flashx: "/work/flashx/mobile-app.webp",
  gheasy: "/work/gheasy/mobile-app.webp",
  jexi: "/work/jexi/in-context.webp",
};

export function Projects() {
  return (
    <section id="work" className="relative scroll-mt-24 py-16 md:py-20">
      <div className="section-shell">
        <SectionHeading
          title="Selected work"
          lead="Explore my work on internet access, mobile data and waste collection in Ghana."
        />

        <nav aria-label="Project links" className="study-links">
          {projects.map(project => (
            <a
              key={project.id}
              href={project.id === "flashx" ? flashxUrl : "#" + project.id}
              target={project.id === "flashx" ? "_blank" : undefined}
              rel={project.id === "flashx" ? "noopener noreferrer" : undefined}
            >
              <img alt="" src={covers[project.id]} />
              <span>{project.name} {project.id === "flashx" ? "↗" : "↓"}</span>
            </a>
          ))}
          <a href="#clients">
            <img alt="" src="/work/clients/california-sheds.webp" />
            <span>Client sites ↓</span>
          </a>
        </nav>
        <div className="study-list mt-8">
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

        <div id="clients"><ClientSites /></div>
        <ClientSitesNote />
      </div>
    </section>
  );
}
