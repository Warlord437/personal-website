"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import type {
  FeaturedProject,
  FeaturedProjectAction,
} from "@/lib/project-showcase";

import { HoverRevealPanel } from "./hover-reveal-panel";
import { MotionMetricPill } from "./motion-metric-pill";

type ProjectMiniStoryProps = {
  project: FeaturedProject;
  active: boolean;
  feature?: boolean;
  wide?: boolean;
  onActivate: () => void;
};

export function ProjectMiniStory({
  project,
  active,
  feature = false,
  wide = false,
  onActivate,
}: ProjectMiniStoryProps) {
  const visibleTags = feature ? project.tags : project.tags.slice(0, 2);
  const hiddenTagCount = Math.max(project.tags.length - visibleTags.length, 0);

  function renderAction(action: FeaturedProjectAction) {
    const external =
      action.external ?? (action.href.startsWith("http") || action.href.endsWith(".pdf"));
    const primary = action.priority !== "secondary";

    return (
      <Link
        key={action.label}
        href={action.href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className={
          primary
            ? "inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.08] px-4 text-sm font-medium text-white transition duration-300 hover:border-white/22 hover:bg-white/[0.12]"
            : "inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-white/72 transition duration-300 hover:border-white/18 hover:bg-white/[0.08] hover:text-white"
        }
      >
        {action.label}
      </Link>
    );
  }

  return (
    <div
      className={`flex h-full flex-col ${
        feature || wide ? "gap-4 lg:justify-center" : "justify-between gap-5"
      }`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-white/48">
            {project.status}
          </span>
          <motion.span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: project.accent.solid,
              boxShadow: `0 0 18px ${project.accent.glow}`,
            }}
            animate={active ? { scale: [1, 1.2, 1], opacity: [0.55, 1, 0.55] } : { scale: 1, opacity: 0.58 }}
            transition={{ duration: 2, repeat: active ? Number.POSITIVE_INFINITY : 0 }}
          />
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-white sm:text-[2rem]">{project.title}</h3>
          <p className="max-w-lg text-sm leading-6 text-white/64 sm:text-[15px]">
            {project.problem}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {visibleTags.map((tag, index) => (
            <MotionMetricPill key={tag} label={tag} delay={index * 0.04} />
          ))}
          {hiddenTagCount > 0 ? (
            <span className="inline-flex min-h-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white/44">
              +{hiddenTagCount}
            </span>
          ) : null}
        </div>

        {feature || wide ? (
          <div className="space-y-4 pt-1">
            <p className="max-w-xl text-sm leading-6 text-white/68">{project.summary}</p>

            <div className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 backdrop-blur-md">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                Key decision
              </span>
              <p className="mt-2 text-sm leading-6 text-white/72">{project.insight}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.actions.length > 0 ? (
                project.actions.map((action) => renderAction(action))
              ) : (
                <button
                  type="button"
                  onClick={onActivate}
                  className="inline-flex items-center gap-3 text-sm font-medium text-white/56 transition duration-300 hover:text-white"
                >
                  <span>View project</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05]">
                    →
                  </span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <HoverRevealPanel active={active}>
            <div className="space-y-4 pt-1">
              <p className="max-w-xl text-sm leading-6 text-white/68">{project.summary}</p>
              <div className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4 backdrop-blur-md">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                  Key decision
                </span>
                <p className="mt-2 text-sm leading-6 text-white/72">{project.insight}</p>
              </div>

              {project.actions.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {project.actions.map((action) => renderAction(action))}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onActivate}
                  className="inline-flex items-center gap-3 text-sm font-medium text-white/56 transition duration-300 hover:text-white"
                >
                  <span>View project</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05]">
                    →
                  </span>
                </button>
              )}
            </div>
          </HoverRevealPanel>
        )}
      </div>
    </div>
  );
}
