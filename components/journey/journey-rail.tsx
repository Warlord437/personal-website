"use client";

import { motion, useReducedMotion } from "framer-motion";

import type { JourneyMilestone } from "@/lib/journey";
import { cn } from "@/lib/utils";

type JourneyRailProps = {
  milestones: readonly JourneyMilestone[];
};

export function JourneyRail({ milestones }: JourneyRailProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative mt-12 sm:mt-14">
      <div className="pointer-events-none absolute bottom-0 left-5 top-0 w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.05),rgba(255,255,255,0.22),rgba(129,140,248,0.08))] lg:left-1/2 lg:-translate-x-1/2" />

      <div className="space-y-12 sm:space-y-14 lg:space-y-10">
        {milestones.map((milestone, index) => {
          const rightAligned = index % 2 === 1;

          return (
            <motion.article
              key={milestone.id}
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.24 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-14 lg:grid lg:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] lg:items-center lg:gap-6 lg:pl-0"
            >
              <div
                className={cn(
                  "space-y-3",
                  rightAligned
                    ? "lg:col-start-3"
                    : "lg:col-start-1 lg:text-right",
                )}
              >
                <div className="space-y-2">
                  <span className="inline-flex text-[10px] font-medium uppercase tracking-[0.28em] text-white/42">
                    {milestone.phase}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-xl font-semibold text-white sm:text-[1.65rem]">
                      {milestone.role}
                    </h3>
                    <p className="text-sm text-white/48 sm:text-[15px]">
                      {milestone.organization} <span className="text-white/28">/</span>{" "}
                      {milestone.period}
                    </p>
                  </div>
                </div>

                <p className="max-w-xl text-sm leading-6 text-white/68 sm:text-[15px]">
                  {milestone.narrative}
                </p>

                <div
                  className={cn(
                    "flex flex-wrap gap-2",
                    !rightAligned && "lg:justify-end",
                  )}
                >
                  {milestone.signals.map((signal) => (
                    <span
                      key={signal}
                      className="inline-flex rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-white/52"
                    >
                      {signal}
                    </span>
                  ))}
                </div>
              </div>

              <div className="absolute left-5 top-1 lg:static lg:col-start-2 lg:flex lg:justify-center">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md">
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `radial-gradient(circle, ${milestone.accent.glow}, transparent 70%)`,
                    }}
                  />
                  <motion.span
                    className="relative h-3.5 w-3.5 rounded-full"
                    style={{
                      backgroundColor: milestone.accent.solid,
                      boxShadow: `0 0 22px ${milestone.accent.glow}`,
                    }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [1, 1.14, 1], opacity: [0.7, 1, 0.7] }
                    }
                    transition={{
                      duration: 3.2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: index * 0.18,
                    }}
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
