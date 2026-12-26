import { useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/site";

const projects = [
  { id: "jexi", name: "Jexi", type: "Smart waste bin", image: "jexi/in-context", alt: "Jexi smart bin on a marble counter beside potted plants" },
  { id: "flashx", name: "FlashX", type: "Wi-Fi hotspot platform", image: "flashx/mobile-app", alt: "FlashX mobile dashboard showing plan usage and quick actions" },
  { id: "gheasy", name: "gheasy", type: "Mobile data bundles", image: "gheasy/mobile-app", alt: "Buying mobile data through gheasy" },
];

function Arrow({ angle = 0 }: { angle?: number }) {
  return <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ transform: 'rotate(' + angle + 'deg)' }}>
    <path d="M4 12h16m-7-7 7 7-7 7" />
  </svg>;
}

export function Hero() {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  return (
    <div className="section-shell">
      <section className="intro">
        <div>
          <p className="flex items-center gap-2.5 text-sm font-medium">
            <span className="size-2 rounded-full bg-emerald-400 light:bg-emerald-600" />
            Available for freelance work
          </p>
          <h1 className="mt-6">I’m Pero<span className="text-accent">.</span></h1>
          <p className="mt-6 max-w-[36ch] text-lg leading-relaxed text-muted lg:text-xl">
            I’m a developer and designer based in {site.location}. I build websites, design brands and prototype connected devices.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="action primary" to="/work">View work <Arrow /></Link>
            <Link className="action" to="/contact">Get in touch <Arrow angle={-45} /></Link>
          </div>
        </div>
        <section aria-label="Featured work" className="min-w-0">
          <Link className="block group" to={"/work#" + project.id}>
            <div className={"preview " + project.id}>
              <img key={project.id} src={"/work/" + project.image + ".webp"}
                srcSet={project.id === "flashx" ? undefined : "/work/" + project.image + "@2x.webp 2x"}
                fetchPriority="high" alt={project.alt} />
              <span>Featured work</span>
            </div>
          </Link>
          <div className="mt-4 flex items-center justify-between gap-2">
            <Link aria-live="polite" className="hover:text-accent" to={"/work#" + project.id}>
              <strong className="flex items-center gap-1 text-xl">{project.name} <Arrow angle={-45} /></strong>
              <span className="text-sm text-muted">{project.type}</span>
            </Link>
            <div className="flex items-center gap-2">
              {[-1, 1].map(step => <button key={step} className="project-arrow"
                aria-label={step < 0 ? "Previous project" : "Next project"}
                onClick={() => setIndex((index + step + projects.length) % projects.length)}>
                <Arrow angle={step < 0 ? 180 : 0} />
              </button>)}
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}
