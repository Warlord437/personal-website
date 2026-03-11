"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { ActiveProjectBrief } from "@/components/projects/active-project-brief";
import { BentoProjectGrid } from "@/components/projects/bento-project-grid";
import { ActiveProjectIndicator } from "@/components/projects/active-project-indicator";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects, type FeaturedProjectId } from "@/lib/project-showcase";

export function FeaturedProjectsShowcase() {
  const [activeProjectId, setActiveProjectId] = useState<FeaturedProjectId>("repo-assistant-ai");
  const activeProject =
    featuredProjects.find((project) => project.id === activeProjectId) ?? featuredProjects[0];

  return (
    <section
      id="featured-projects"
      className="section-space border-t border-white/8"
      aria-labelledby="featured-projects-title"
    >
      <MotionReveal>
        <SectionHeading
          eyebrow="Featured Projects"
          titleId="featured-projects-title"
          title="Featured systems first. Repo Assistant carries the deepest PM signal."
          description="Use the grid for a fast scan across the product set, then open Repo Assistant for the clearest end-to-end case study."
        />
      </MotionReveal>

      <MotionReveal delay={0.08} amount={0.14} className="mt-10 lg:mt-14">
        <div className="surface-card overflow-hidden p-4 sm:p-5 lg:p-6">
          <div className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-stretch lg:gap-5">
              <div className="rounded-[1.65rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
                      Quick Scan
                    </span>
                    <p className="text-sm leading-6 text-white/62">
                      Compare the systems quickly, then go deep only where the product logic and PM judgment need a closer read.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Select a system",
                      "Scan the product logic",
                      "Open proof if needed",
                    ].map((step) => (
                      <span
                        key={step}
                        className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white/48"
                      >
                        {step}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/36">
                      Active Project
                    </span>
                    <ActiveProjectIndicator
                      projects={featuredProjects}
                      activeId={activeProjectId}
                      onSelect={setActiveProjectId}
                    />
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  className="h-full"
                  initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ActiveProjectBrief
                    project={activeProject}
                    projectIndex={featuredProjects.findIndex((project) => project.id === activeProject.id)}
                    totalProjects={featuredProjects.length}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <BentoProjectGrid
              projects={featuredProjects}
              activeProjectId={activeProjectId}
              onActivate={setActiveProjectId}
            />
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
