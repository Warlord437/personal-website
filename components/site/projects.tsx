import { projects } from "@/lib/content";

import { SectionHeading } from "./section-heading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-h"
      className="border-t border-line py-[clamp(56px,8vw,96px)]"
    >
      <SectionHeading id="projects-h">Projects</SectionHeading>
      <div className="mt-8">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-wrap gap-x-10 gap-y-2 border-b border-line py-7 last:border-b-0"
          >
            <div className="flex-[0_1_280px]">
              <h3 className="text-[28px] font-bold leading-tight">{project.name}</h3>
              <p className="mt-1 text-base text-quiet">{project.kind}</p>
            </div>
            <p className="m-0 flex-[1_1_360px] text-body">{project.summary}</p>
            <div className="flex flex-none flex-wrap gap-x-5 gap-y-1 text-base">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 text-cobalt underline underline-offset-[3px] hover:text-cobalt-dark"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
