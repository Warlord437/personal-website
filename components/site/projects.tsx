import Image from "next/image";

import { builtProjects, privateProject, type BuiltProject } from "@/lib/content";

import { Chip, ChipRow } from "./chip";
import { Gallery } from "./gallery";
import { LinkRow } from "./link-row";
import { SectionHeading } from "./section-heading";

function ProjectCard({ project }: { project: BuiltProject }) {
  return (
    <article
      data-reveal
      className="flex flex-col gap-4 rounded-[18px] border border-line bg-white p-4"
    >
      <Image
        src={project.banner.src}
        alt={project.banner.alt}
        unoptimized
        className="block h-auto w-full rounded-xl"
      />
      <div className="flex flex-wrap items-start gap-x-8 gap-y-5">
        <div className="min-w-0 flex-[1_1_440px]">
          <Gallery images={project.gallery} sizes="(min-width: 1120px) 560px, 100vw" />
        </div>
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5 px-1.5 pt-1.5">
          <ChipRow>
            {project.chips.map((chip) => (
              <Chip key={chip}>{chip}</Chip>
            ))}
          </ChipRow>
          <h3 className="text-[28px] font-extrabold">{project.name}</h3>
          <p className="m-0 text-[17px] text-body">{project.summary}</p>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {project.features.map((feature) => (
              <li key={feature.lead} className="flex gap-3 text-base text-soft">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-cobalt"
                />
                <span>
                  <strong className="font-bold text-ink">{feature.lead}</strong> {feature.text}
                </span>
              </li>
            ))}
          </ul>
          <LinkRow links={project.links} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-h"
      className="border-t border-line py-[clamp(56px,8vw,96px)]"
    >
      <SectionHeading id="projects-h">Other things I have built</SectionHeading>
      <p data-reveal className="mt-4 max-w-[40em] text-body">
        Products and tools from my work in product and AI.
      </p>
      <div className="mt-10 flex flex-col gap-6">
        {builtProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
        <article
          data-reveal
          className="flex flex-wrap items-start gap-x-10 gap-y-3 rounded-[18px] border border-line bg-white p-7"
        >
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3">
            <ChipRow>
              {privateProject.chips.map((chip) => (
                <Chip key={chip}>{chip}</Chip>
              ))}
            </ChipRow>
            <h3 className="text-[28px] font-extrabold">{privateProject.name}</h3>
          </div>
          <p className="m-0 min-w-0 flex-[2_1_420px] text-[17px] text-body">{privateProject.text}</p>
        </article>
      </div>
    </section>
  );
}
