"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import type { JourneyMilestone } from "@/lib/journey";
import { cn } from "@/lib/utils";

const desktopPath =
  "M 8 76 C 14 68, 18 60, 22 54 S 32 34, 36 30 S 46 48, 50 58 S 60 70, 64 70 S 74 50, 78 40 S 88 22, 92 16";

const desktopStops = [
  { x: 8, y: 76, align: "left" },
  { x: 22, y: 54, align: "left" },
  { x: 36, y: 30, align: "left" },
  { x: 50, y: 58, align: "right" },
  { x: 64, y: 70, align: "right" },
  { x: 78, y: 40, align: "right" },
  { x: 92, y: 16, align: "right" },
] as const;

const pathProgressStops = [0.08, 0.22, 0.38, 0.53, 0.66, 0.84, 1] as const;

type JourneyExperienceMapProps = {
  milestones: readonly JourneyMilestone[];
};

type DesktopNodeProps = {
  milestone: JourneyMilestone;
  index: number;
  active: boolean;
  onSelect: (id: string) => void;
};

function DesktopNode({
  milestone,
  index,
  active,
  onSelect,
}: DesktopNodeProps) {
  const position = desktopStops[index] ?? desktopStops[desktopStops.length - 1];
  const labelLeft = position.align === "left";

  return (
    <button
      type="button"
      onMouseEnter={() => onSelect(milestone.id)}
      onFocus={() => onSelect(milestone.id)}
      onClick={() => onSelect(milestone.id)}
      className="absolute -translate-x-1/2 -translate-y-1/2 text-left outline-none"
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
      aria-label={`${milestone.role} at ${milestone.organization}`}
    >
      <motion.div
        animate={active ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={{ duration: 3.2, repeat: active ? Number.POSITIVE_INFINITY : 0, ease: "easeInOut" }}
        className="relative flex h-16 w-16 items-center justify-center"
      >
        <span
          className="absolute inset-0 rounded-full blur-2xl transition duration-500"
          style={{
            background: active ? milestone.accent.glow : "rgba(255,255,255,0.04)",
            opacity: active ? 1 : 0.55,
          }}
        />
        <span
          className="relative flex h-14 w-14 items-center justify-center rounded-full border backdrop-blur-md transition duration-300"
          style={{
            borderColor: active ? milestone.accent.border : "rgba(255,255,255,0.08)",
            background: active ? "rgba(12,20,32,0.86)" : "rgba(7,12,22,0.72)",
            boxShadow: active ? `0 0 36px ${milestone.accent.glow}` : "none",
          }}
        >
          <span
            className="h-4 w-4 rounded-full"
            style={{
              backgroundColor: milestone.accent.solid,
              boxShadow: `0 0 18px ${milestone.accent.glow}`,
            }}
          />
        </span>
      </motion.div>

      <AnimatePresence initial={false}>
        {active ? (
          <motion.div
            initial={{ opacity: 0, x: labelLeft ? 12 : -12, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: labelLeft ? 8 : -8, filter: "blur(8px)" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "absolute top-1/2 z-10 w-56 -translate-y-1/2 rounded-[1.2rem] border border-white/10 bg-slate-950/84 px-4 py-3 shadow-[0_18px_50px_rgba(2,6,23,0.5)] backdrop-blur-xl",
              labelLeft ? "left-[calc(100%+1rem)]" : "right-[calc(100%+1rem)] text-right",
            )}
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
              {milestone.phase}
            </span>
            <p className="mt-2 text-sm font-medium text-white/88">{milestone.role}</p>
            <p className="mt-1 text-xs leading-5 text-white/48">
              {milestone.organization} / {milestone.period}
            </p>
          </motion.div>
        ) : (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              "absolute top-[calc(100%+0.25rem)] text-[10px] font-medium uppercase tracking-[0.22em] text-white/34",
              position.align === "left" ? "left-0" : "right-0",
            )}
          >
            {milestone.phase}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function JourneyExperienceMap({ milestones }: JourneyExperienceMapProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(
    milestones[milestones.length - 1]?.id ?? milestones[0]?.id ?? "",
  );

  const activeIndex = milestones.findIndex((milestone) => milestone.id === activeId);
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;
  const activeMilestone = milestones[safeIndex];
  const previousMilestone = safeIndex > 0 ? milestones[safeIndex - 1] : null;
  const nextMilestone = safeIndex < milestones.length - 1 ? milestones[safeIndex + 1] : null;
  const activeProgress = pathProgressStops[safeIndex] ?? 1;

  const mobileMilestones = useMemo(() => milestones, [milestones]);

  if (!activeMilestone) {
    return null;
  }

  return (
    <div className="surface-card relative mt-10 overflow-hidden p-5 sm:mt-12 sm:p-6 lg:mt-14 lg:p-7">
      <div className="pointer-events-none absolute inset-0 bg-grid-soft bg-[size:54px_54px] opacity-[0.08] [mask-image:radial-gradient(circle_at_center,white,transparent_85%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.09),transparent_28%),radial-gradient(circle_at_80%_16%,rgba(129,140,248,0.09),transparent_24%),radial-gradient(circle_at_72%_78%,rgba(45,212,191,0.08),transparent_26%)]" />

      <div className="relative grid gap-6 xl:grid-cols-[minmax(0,1.18fr)_minmax(20rem,0.82fr)] xl:gap-7">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                Experience map
              </span>
              <p className="text-sm text-white/58">
                Select a stage to see what capability it added to my product judgment.
              </p>
            </div>
            <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-white/48">
              Stage {String(safeIndex + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
            </span>
          </div>

          <div className="hidden h-[38rem] rounded-[1.9rem] border border-white/8 bg-slate-950/50 p-6 lg:block xl:h-[40rem]">
            <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_78%,rgba(34,211,238,0.1),transparent_22%),radial-gradient(circle_at_88%_20%,rgba(245,158,11,0.1),transparent_20%)]" />

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                aria-hidden
              >
                <path
                  d={desktopPath}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="0.85"
                  strokeLinecap="round"
                  strokeDasharray="1.6 2.2"
                />
                <motion.path
                  d={desktopPath}
                  fill="none"
                  stroke="rgba(34,211,238,0.92)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: activeProgress }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    filter: "drop-shadow(0 0 10px rgba(34,211,238,0.4))",
                  }}
                />
              </svg>

              <div className="pointer-events-none absolute left-6 top-6 text-[10px] font-medium uppercase tracking-[0.24em] text-white/34">
                Foundation
              </div>
              <div className="pointer-events-none absolute left-[42%] top-10 text-[10px] font-medium uppercase tracking-[0.24em] text-white/34">
                Workflow design
              </div>
              <div className="pointer-events-none absolute right-6 top-6 text-[10px] font-medium uppercase tracking-[0.24em] text-white/34">
                AI systems
              </div>
              <div className="pointer-events-none absolute bottom-6 left-6 text-xs text-white/30">
                Start
              </div>
              <div className="pointer-events-none absolute right-6 top-[18%] text-xs text-white/30">
                Current focus
              </div>

              {milestones.map((milestone, index) => (
                <DesktopNode
                  key={milestone.id}
                  milestone={milestone}
                  index={index}
                  active={milestone.id === activeMilestone.id}
                  onSelect={setActiveId}
                />
              ))}
            </div>
          </div>

          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 no-scrollbar lg:hidden">
            {mobileMilestones.map((milestone, index) => {
              const active = milestone.id === activeMilestone.id;

              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => setActiveId(milestone.id)}
                  className={cn(
                    "min-w-fit rounded-full border px-4 py-2.5 text-left text-xs font-medium uppercase tracking-[0.22em] transition duration-300",
                    active
                      ? "border-white/16 bg-white/[0.08] text-white"
                      : "border-white/10 bg-white/[0.03] text-white/48",
                  )}
                >
                  {String(index + 1).padStart(2, "0")} {milestone.phase}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-[1.9rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 16, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                    Active stage
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-balance text-3xl font-semibold text-white sm:text-[2.55rem]">
                      {activeMilestone.role}
                    </h3>
                    <p className="text-sm text-white/48 sm:text-[15px]">
                      {activeMilestone.organization} <span className="text-white/26">/</span>{" "}
                      {activeMilestone.period}
                    </p>
                  </div>
                </div>

                <span
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                  style={{
                    borderColor: activeMilestone.accent.border,
                    background: "rgba(255,255,255,0.04)",
                    color: activeMilestone.accent.solid,
                    boxShadow: `0 0 26px ${activeMilestone.accent.glow}`,
                  }}
                >
                  {String(safeIndex + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="rounded-[1.5rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] p-5">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                  What this stage built
                </span>
                <p className="mt-3 text-lg leading-8 text-white/82">{activeMilestone.builds}</p>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                  How it shaped my work
                </span>
                <p className="text-sm leading-7 text-white/66 sm:text-[15px]">
                  {activeMilestone.narrative}
                </p>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                  Capabilities sharpened here
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeMilestone.signals.map((signal) => (
                    <span
                      key={signal}
                      className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-white/56"
                    >
                      {signal}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4">
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/40">
                    Before this
                  </span>
                  <p className="mt-2 text-sm font-medium text-white/82">
                    {previousMilestone ? previousMilestone.phase : "Starting point"}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-white/56">
                    {previousMilestone
                      ? previousMilestone.role
                      : "Technical foundations that shaped how I work with engineers and systems."}
                  </p>
                </div>

                <div className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4">
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/40">
                    What it unlocked
                  </span>
                  <p className="mt-2 text-sm font-medium text-white/82">
                    {nextMilestone ? nextMilestone.phase : "Current focus"}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-white/56">
                    {nextMilestone
                      ? nextMilestone.builds
                      : "This is the work I am focused on now."}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
