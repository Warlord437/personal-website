"use client";

import Link from "next/link";

import { MotionMetricPill } from "@/components/projects/motion-metric-pill";
import type { FeaturedProject } from "@/lib/project-showcase";

type ActiveProjectBriefProps = {
  project: FeaturedProject;
  projectIndex: number;
  totalProjects: number;
};

export function ActiveProjectBrief({
  project,
  projectIndex,
  totalProjects,
}: ActiveProjectBriefProps) {
  return (
    <div className="relative h-full overflow-hidden rounded-[1.65rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-6">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at top right, ${project.accent.glow}, transparent 34%)`,
        }}
      />

      <div className="relative flex h-full min-h-[18rem] flex-col gap-5">
        <div className="space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-white/52">
                  {project.status}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-white/44">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: project.accent.solid,
                      boxShadow: `0 0 18px ${project.accent.glow}`,
                    }}
                  />
                  Stage {String(projectIndex + 1).padStart(2, "0")} / {String(totalProjects).padStart(2, "0")}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-balance text-2xl font-semibold text-white sm:text-[2.2rem]">
                  {project.title}
                </h3>
                <p className="max-w-2xl text-sm leading-7 text-white/70 sm:text-[15px]">
                  {project.summary}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
              {project.actions.map((action) => {
                const external =
                  action.external ?? (action.href.startsWith("http") || action.href.endsWith(".pdf"));
                const primary = action.priority !== "secondary";

                return (
                  <Link
                    key={`${project.id}-${action.label}`}
                    href={action.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className={
                      primary
                        ? "inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.08] px-4 text-xs font-medium uppercase tracking-[0.2em] text-white transition duration-300 hover:border-white/20 hover:bg-white/[0.12]"
                        : "inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 text-xs font-medium uppercase tracking-[0.2em] text-white/64 transition duration-300 hover:border-white/18 hover:bg-white/[0.08] hover:text-white"
                    }
                  >
                    {action.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.25rem] border border-white/8 bg-white/[0.03] px-4 py-4">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/38">
              What this product proves
            </span>
            <p className="mt-2 text-sm leading-6 text-white/72">
              It shows how I turn a high-friction workflow into a structured product system with explicit tradeoffs, trust design, and a clear artifact trail.
            </p>
          </div>
        </div>

        <div className="mt-auto space-y-5">
          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="rounded-[1.25rem] border border-white/8 bg-white/[0.03] px-4 py-4">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/38">
                What breaks
              </span>
              <p className="mt-2 text-sm leading-6 text-white/76">{project.problem}</p>
            </div>

            <div className="rounded-[1.25rem] border border-white/8 bg-white/[0.03] px-4 py-4">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/38">
                Why it is built this way
              </span>
              <p className="mt-2 text-sm leading-6 text-white/72">{project.insight}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, index) => (
              <MotionMetricPill key={tag} label={tag} delay={index * 0.04} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
