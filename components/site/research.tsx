import { researchQuestions, researchWork } from "@/lib/content";

import { SectionHeading } from "./section-heading";

export function Research() {
  return (
    <section
      id="research"
      aria-labelledby="research-h"
      className="border-t border-line py-[clamp(56px,8vw,96px)]"
    >
      <SectionHeading id="research-h">Research</SectionHeading>
      <p className="mt-5 max-w-[40em] text-body">
        AI agents now write code, review it and sometimes approve each other. I study how teams
        can catch failures and keep responsibility clear as more of that work moves to agents.
      </p>
      <div className="mt-10 flex flex-wrap gap-5">
        {researchWork.map((work) => (
          <article
            key={work.title}
            className={`min-w-0 rounded-2xl border border-line bg-white p-7 ${
              work.wide ? "flex-[1_1_420px]" : "flex-[1_1_320px]"
            }`}
          >
            <p className="m-0 flex flex-wrap gap-2 text-sm">
              {work.tags.map((tag, index) => (
                <span
                  key={tag}
                  className={`rounded-full px-3 py-1 ${
                    work.wide && index === 0 ? "bg-cobalt-tint text-cobalt-ink" : "bg-ground text-soft"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </p>
            <h3 className="mt-[18px] text-[25px] font-bold leading-[1.2]">{work.title}</h3>
            <p className="mt-3.5 text-[17px] text-body">{work.summary}</p>
          </article>
        ))}
      </div>
      <h3 className="mt-14 text-xl font-bold">Questions I am working on</h3>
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
