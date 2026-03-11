"use client";

import { LayoutGroup, motion } from "framer-motion";

import type {
  FeaturedProject,
  FeaturedProjectId,
} from "@/lib/project-showcase";

type ActiveProjectIndicatorProps = {
  projects: readonly FeaturedProject[];
  activeId: FeaturedProjectId;
  onSelect: (id: FeaturedProjectId) => void;
};

export function ActiveProjectIndicator({
  projects,
  activeId,
  onSelect,
}: ActiveProjectIndicatorProps) {
  return (
    <LayoutGroup>
      <div className="flex flex-wrap gap-2">
        {projects.map((project) => {
          const active = project.id === activeId;

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelect(project.id)}
              className="relative overflow-hidden rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-white/54 transition duration-300 hover:text-white focus-visible:text-white"
            >
              {active ? (
                <motion.span
                  layoutId="active-project-pill"
                  className="absolute inset-0 rounded-full border border-white/14 bg-white/[0.08]"
                  transition={{ type: "spring", stiffness: 280, damping: 28 }}
                />
              ) : null}
              <span className="relative z-10">{project.title}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
