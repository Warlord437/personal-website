"use client";

import { motion, useReducedMotion } from "framer-motion";

type BuildProcessCardProps = {
  step: string;
  title: string;
  description: string;
  focus: string;
  unlocks: string;
  index: number;
};

const glowClasses = [
  "from-cyan-400/18 via-cyan-400/8 to-transparent",
  "from-sky-400/18 via-sky-400/8 to-transparent",
  "from-indigo-400/18 via-indigo-400/8 to-transparent",
  "from-teal-400/18 via-teal-400/8 to-transparent",
] as const;

export function BuildProcessCard({
  step,
  title,
  description,
  focus,
  unlocks,
  index,
}: BuildProcessCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const glowClass = glowClasses[index % glowClasses.length];

  return (
    <motion.article
      whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.01 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-5 shadow-panel backdrop-blur-xl sm:p-6"
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glowClass} opacity-0 transition duration-500 group-hover:opacity-100`}
      />
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(103,232,249,0.7),transparent)] opacity-70" />

      <div className="relative space-y-5">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-white/42">
            Step {step}
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-[11px] font-medium uppercase tracking-[0.16em] text-white/58">
            0{index + 1}
          </span>
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-white">{title}</h3>
          <p className="text-sm leading-6 text-white/66 sm:text-[15px]">{description}</p>
        </div>

        <div className="grid gap-3">
          <div className="rounded-[1.25rem] border border-white/8 bg-white/[0.03] px-4 py-4">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
              What I’m Solving For
            </span>
            <p className="mt-2 text-sm leading-6 text-white/70">{focus}</p>
          </div>
          <div className="rounded-[1.25rem] border border-cyan-300/10 bg-cyan-300/6 px-4 py-4">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-cyan-100/58">
              What This Unlocks
            </span>
            <p className="mt-2 text-sm leading-6 text-white/74">{unlocks}</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
