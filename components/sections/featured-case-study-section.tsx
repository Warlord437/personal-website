"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { RepoCaseStudyNarrative } from "@/components/case-study/repo-case-study-narrative";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { RepoCaseStudyPanel } from "@/components/visuals/repo-case-study-panel";
import { featuredProjects } from "@/lib/project-showcase";
import { repoAssistantAiStory } from "@/lib/story/repo-assistant-ai";
import type { RepoAssistantLensId } from "@/lib/story/repo-assistant-ai";

export function FeaturedCaseStudySection() {
  const [activeLensId, setActiveLensId] = useState<RepoAssistantLensId>("problem");
  const repoProject = featuredProjects.find((project) => project.id === "repo-assistant-ai");
  const repoActions = repoProject?.actions.filter(
    (action) => action.external || action.href !== "#featured-case-study",
  );
  const activeLens = useMemo(
    () =>
      repoAssistantAiStory.lenses.find((lens) => lens.id === activeLensId) ??
      repoAssistantAiStory.lenses[0],
    [activeLensId],
  );

  return (
    <section
      id="featured-case-study"
      className="section-space border-t border-white/8"
      aria-labelledby="featured-case-study-title"
    >
      <MotionReveal>
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white/48">
            Featured Case Study
          </span>
          <div className="space-y-3">
            <h2
              id="featured-case-study-title"
              className="text-balance text-3xl font-semibold text-white sm:text-4xl lg:text-[3.1rem]"
            >
              {repoAssistantAiStory.title}
            </h2>
            <p className="max-w-2xl text-base text-white/66 sm:text-lg">
              {repoAssistantAiStory.subtitle}
            </p>
            <div className="max-w-2xl border-l border-cyan-300/30 pl-4">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/40">
                Why this is the deep dive
              </span>
              <p className="mt-2 text-sm leading-7 text-white/64 sm:text-[15px]">
                This project shows the full loop: workflow framing, system architecture, and the trust model behind grounded AI answers.
              </p>
            </div>
            {repoActions && repoActions.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {repoActions.map((action) => (
                  <Link
                    key={action.label}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noreferrer" : undefined}
                    className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs font-medium uppercase tracking-[0.2em] text-white/66 transition duration-300 hover:border-white/18 hover:bg-white/[0.07] hover:text-white"
                  >
                    {action.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </MotionReveal>

      <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(23rem,0.98fr)]">
        <MotionReveal className="h-full">
          <RepoCaseStudyNarrative
            overview={repoAssistantAiStory.overview}
            lenses={repoAssistantAiStory.lenses}
            activeLensId={activeLensId}
            onSelect={setActiveLensId}
            steps={repoAssistantAiStory.solution.steps}
            targetUsers={repoAssistantAiStory.impact.targetUsers}
          />
        </MotionReveal>

        <MotionReveal delay={0.08} className="h-full">
          <div className="surface-card h-full p-4 sm:p-5">
            <RepoCaseStudyPanel activeLens={activeLens} />
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
