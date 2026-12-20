"use client";

import type {
  FeaturedProject,
  FeaturedProjectId,
} from "@/lib/project-showcase";

import { InteractiveProjectCard } from "./interactive-project-card";

type BentoProjectGridProps = {
  projects: readonly FeaturedProject[];
  activeProjectId: FeaturedProjectId;
  onActivate: (id: FeaturedProjectId) => void;
};

const desktopLayout: Record<FeaturedProjectId, string> = {
  citefind: "md:col-span-12 lg:col-span-7 lg:row-span-2",
  "frontier-outpost": "md:col-span-6 lg:col-span-5",
  "repo-assistant-ai": "md:col-span-6 lg:col-span-5",
  "case-agent": "md:col-span-6 lg:col-span-6",
  "t-bird-ai": "md:col-span-6 lg:col-span-6",
};

export function BentoProjectGrid({
  projects,
  activeProjectId,
  onActivate,
}: BentoProjectGridProps) {
  return (
    <>
      <div className="-mx-4 no-scrollbar overflow-x-auto px-4 pb-2 md:hidden">
        <div className="flex w-max gap-4">
          {projects.map((project) => (
            <div key={project.id} className="w-[84vw] max-w-[24rem] min-w-[18rem]">
              <InteractiveProjectCard
                project={project}
                activeProjectId={activeProjectId}
                onActivate={onActivate}
                className="min-h-[29rem]"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:grid md:auto-rows-[14rem] md:grid-cols-12 md:gap-4 lg:auto-rows-[14.5rem]">
        {projects.map((project) => (
          <InteractiveProjectCard
            key={project.id}
            project={project}
            activeProjectId={activeProjectId}
            onActivate={onActivate}
            className={desktopLayout[project.id]}
          />
        ))}
      </div>
    </>
  );
}
