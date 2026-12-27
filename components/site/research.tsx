import Image from "next/image";

import { ongoingResearch, papers, researchQuestions, type ResearchProject } from "@/lib/content";

import { Chip, ChipRow } from "./chip";
import { Gallery } from "./gallery";
import { LinkRow } from "./link-row";
import { ResultDots } from "./result-dots";
import { SectionHeading } from "./section-heading";

function ResearchFeature({ project }: { project: ResearchProject }) {
  const { banner, result } = project;

  return (
    <article data-reveal className="rounded-[18px] border border-line bg-white p-4">
      {banner ? (
        <a href={banner.href} target="_blank" rel="noreferrer" className="block">
          <Image
            src={banner.src}
            alt={banner.alt}
            unoptimized
            className="block h-auto w-full rounded-[14px]"
          />
        </a>
      ) : (
        <Gallery images={project.gallery} />
      )}
      <div className="flex flex-wrap gap-x-10 gap-y-2 px-3 pb-1 pt-4">
        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3">
          <ChipRow>
            <Chip tone="ongoing">Ongoing</Chip>
            {project.chips.map((chip) => (
              <Chip key={chip}>{chip}</Chip>
            ))}
          </ChipRow>
          <h4 className="text-[30px] font-extrabold">{project.name}</h4>
          <p className="m-0 text-[19px] font-semibold leading-[1.35] text-cobalt-ink">
            {project.question}
          </p>
          <p className="m-0 text-[17px] text-body">{project.summary}</p>
        </div>
        <div className="flex min-w-0 flex-[2_1_420px] flex-col">
          <dl className="m-0">
            {project.rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap gap-x-4 gap-y-0.5 border-t border-hairline py-3"
              >
                <dt className="flex-[0_0_130px] pt-0.5 text-sm font-bold text-quiet">{row.label}</dt>
                <dd className="m-0 flex-[1_1_260px] text-base text-soft">{row.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-1">
            <LinkRow links={project.links} />
          </div>
        </div>
      </div>
      {result ? (
        <div className="mt-4 flex flex-wrap gap-4">
          <div className="min-w-0 flex-[1_1_340px]">
            <ResultDots result={result} />
          </div>
          <div className="min-w-0 flex-[1.4_1_400px]">
            <Gallery images={project.gallery} sizes="(min-width: 1120px) 600px, 100vw" />
          </div>
        </div>
      ) : null}
    </article>
  );
}

export function Research() {
  return (
    <section
      id="research"
      aria-labelledby="research-h"
      className="border-t border-line py-[clamp(56px,8vw,96px)]"
    >
      <SectionHeading id="research-h">Research</SectionHeading>
      <p data-reveal className="mt-4 max-w-[40em] text-body">
        AI agents now write code, review it and sometimes approve each other. I study how teams
        can catch failures and keep responsibility clear as more of that work moves to agents.
      </p>

      <h3 className="mt-12 text-[28px] font-extrabold">Ongoing research</h3>
      <div className="mt-6 flex flex-col gap-6">
        {ongoingResearch.map((project) => (
          <ResearchFeature key={project.name} project={project} />
        ))}
      </div>

      <h3 className="mt-14 text-[28px] font-extrabold">Papers</h3>
      <div className="mt-6 flex flex-wrap gap-5">
        {papers.map((paper) => (
          <details
            key={paper.title}
            data-reveal
            className={`min-w-0 rounded-2xl border border-line bg-white p-7 ${
              paper.wide ? "flex-[1_1_420px]" : "flex-[1_1_320px]"
            }`}
          >
            <summary>
              <ChipRow>
                {paper.chips.map((chip) => (
                  <Chip key={chip.text} tone={chip.tone}>
                    {chip.text}
                  </Chip>
                ))}
              </ChipRow>
              <h4 className="mt-[18px] text-[25px] font-bold leading-[1.2]">{paper.title}</h4>
              <span className="mt-2 inline-flex min-h-11 items-center font-medium text-cobalt">
                <span className="more-label">Show what it looks at</span>
                <span className="less-label">Show less</span>
              </span>
            </summary>
            <p className="mt-2 text-[17px] text-body">{paper.summary}</p>
            {paper.link ? (
              <div className="mt-3">
                <LinkRow links={[paper.link]} />
              </div>
            ) : null}
          </details>
        ))}
      </div>

      <h3 className="mt-12 text-xl font-bold">Questions I am working on</h3>
      <ul className="mt-3 max-w-[46em] list-none p-0">
        {researchQuestions.map((question) => (
          <li
            key={question}
            className="border-b border-line py-4 text-[clamp(20px,2.2vw,24px)] leading-[1.35] last:border-b-0"
          >
            {question}
          </li>
        ))}
      </ul>
    </section>
  );
}
