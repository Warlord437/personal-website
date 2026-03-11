"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import type { FeaturedProject, FeaturedProjectId } from "@/lib/project-showcase";
import { cn } from "@/lib/utils";

import { ProjectMiniStory } from "./project-mini-story";
import { ProjectVisualScene } from "./project-visual-scene";
import { SpotlightCard } from "./spotlight-card";

type InteractiveProjectCardProps = {
  project: FeaturedProject;
  activeProjectId: FeaturedProjectId;
  onActivate: (id: FeaturedProjectId) => void;
  className?: string;
};

export function InteractiveProjectCard({
  project,
  activeProjectId,
  onActivate,
  className,
}: InteractiveProjectCardProps) {
  const [hovered, setHovered] = useState(false);
  const active = activeProjectId === project.id || hovered;
  const feature = project.layout === "feature";
  const wide = project.layout === "wide";

  return (
    <motion.article
      layout
      className={cn("relative h-full", className)}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <SpotlightCard
        active={active}
        accentGlow={project.accent.glow}
        accentBorder={project.accent.border}
        className="h-full"
        onPointerEnter={() => {
          setHovered(true);
          onActivate(project.id);
        }}
        onPointerLeave={() => setHovered(false)}
        onClick={() => onActivate(project.id)}
      >
        <div
          className={cn(
            "relative grid h-full gap-5 p-5 sm:p-6",
            feature &&
              "lg:grid-cols-[minmax(0,0.84fr)_minmax(18rem,1.16fr)] lg:items-center lg:gap-8",
            wide &&
              "lg:grid-cols-[minmax(0,0.95fr)_minmax(18rem,0.85fr)] lg:items-center lg:gap-6",
            !feature && !wide && "grid-rows-[auto_1fr]",
          )}
        >
          <div className={cn("space-y-5", (feature || wide) && "lg:order-1")}>
            <ProjectMiniStory
              project={project}
              active={active}
              feature={feature}
              wide={wide}
              onActivate={() => onActivate(project.id)}
            />
          </div>

          <div
            className={cn(
              "min-h-[13rem]",
              feature && "lg:order-2 lg:min-h-[21rem]",
              wide && "lg:order-2 lg:min-h-[14rem]",
              !feature && !wide && "min-h-[12.5rem]",
            )}
          >
            <ProjectVisualScene project={project} active={active} />
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}
