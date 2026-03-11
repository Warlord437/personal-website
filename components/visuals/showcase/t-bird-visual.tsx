"use client";

import { motion, useReducedMotion } from "framer-motion";

type TBirdVisualProps = {
  active: boolean;
};

export function TBirdVisual({ active }: TBirdVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative h-full min-h-[12rem] overflow-hidden rounded-[1.6rem] border border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.14),transparent_30%),linear-gradient(180deg,rgba(15,23,42,0.7),rgba(2,6,23,0.84))]">
      <div className="absolute inset-0 bg-grid-soft bg-[size:38px_38px] opacity-[0.08] [mask-image:radial-gradient(circle_at_center,white,transparent_88%)]" />

      <div className="absolute left-5 top-5 flex max-w-[11rem] flex-col gap-3">
        {["Offer framed", "Counter", "Decision"].map((label, index) => (
          <motion.div
            key={label}
            className="rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-3 text-sm text-white/70 backdrop-blur-md"
            animate={
              active && !prefersReducedMotion
                ? { x: [0, 10, 0], opacity: [0.5, 1, 0.5] }
                : { x: 0, opacity: index === 1 ? 0.92 : 0.66 }
            }
            transition={{
              duration: 2.6,
              delay: index * 0.2,
              repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
              repeatDelay: 0.5,
            }}
          >
            {label}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="absolute left-[42%] top-[32%] h-16 w-px bg-[linear-gradient(180deg,rgba(45,212,191,0.7),rgba(148,163,184,0.08))]"
        animate={
          active && !prefersReducedMotion
            ? { scaleY: [0.4, 1, 0.6], opacity: [0.2, 0.9, 0.3] }
            : { scaleY: 1, opacity: 0.4 }
        }
        transition={{ duration: 2.4, repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0 }}
        style={{ transformOrigin: "top center" }}
      />

      <div className="absolute right-4 top-5 w-[12rem] rounded-[1.35rem] border border-white/10 bg-slate-950/64 p-3.5 backdrop-blur-md">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/42">
            Evaluation
          </span>
          <motion.span
            className="h-2.5 w-2.5 rounded-full bg-teal-300/80 shadow-[0_0_18px_rgba(45,212,191,0.26)]"
            animate={
              active && !prefersReducedMotion
                ? { opacity: [0.4, 1, 0.4], scale: [1, 1.14, 1] }
                : { opacity: 0.8, scale: 1 }
            }
            transition={{ duration: 1.8, repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0 }}
          />
        </div>
        <div className="space-y-3">
          {[0.82, 0.58, 0.74].map((width, index) => (
            <div key={width} className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/36">
                Signal {index + 1}
              </span>
              <div className="h-2 rounded-full bg-white/8">
                <motion.div
                  className="h-full rounded-full bg-[linear-gradient(90deg,rgba(45,212,191,0.9),rgba(96,165,250,0.76))]"
                  animate={active ? { width: [`${width * 60}%`, `${width * 100}%`] } : { width: `${width * 100}%` }}
                  transition={{
                    duration: 1.6,
                    delay: index * 0.12,
                    repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
                    repeatType: "mirror",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
