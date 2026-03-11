"use client";

import { motion, useReducedMotion } from "framer-motion";

type CaseAgentVisualProps = {
  active: boolean;
};

export function CaseAgentVisual({ active }: CaseAgentVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative h-full min-h-[12rem] overflow-hidden rounded-[1.6rem] border border-white/8 bg-[radial-gradient(circle_at_top_right,rgba(96,165,250,0.14),transparent_36%),linear-gradient(180deg,rgba(15,23,42,0.72),rgba(2,6,23,0.84))]">
      <div className="absolute inset-0 bg-grid-soft bg-[size:38px_38px] opacity-[0.1] [mask-image:radial-gradient(circle_at_center,white,transparent_88%)]" />

      <div className="absolute left-4 top-5 flex flex-col gap-3">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className="h-14 w-24 rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md"
            animate={
              active && !prefersReducedMotion
                ? { x: [0, 10 + index * 4, 0], y: [0, -4, 0], rotate: [0, -3 + index, 0] }
                : { x: 0, y: 0, rotate: 0 }
            }
            transition={{
              duration: 3 + index * 0.3,
              repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        className="absolute left-[8.5rem] top-1/2 h-px w-20 -translate-y-1/2 bg-[linear-gradient(90deg,rgba(96,165,250,0.6),rgba(148,163,184,0.06))]"
        animate={
          active && !prefersReducedMotion
            ? { scaleX: [0.4, 1, 0.7], opacity: [0.24, 0.7, 0.32] }
            : { scaleX: 0.9, opacity: 0.36 }
        }
        transition={{ duration: 2.4, repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0 }}
        style={{ transformOrigin: "left center" }}
      />

      <div className="absolute right-4 top-4 w-[11rem] rounded-[1.35rem] border border-white/10 bg-slate-950/62 p-3.5 backdrop-blur-md">
        <div className="mb-3 flex gap-2">
          {["raw", "pattern", "risk"].map((item, index) => (
            <motion.span
              key={item}
              className="rounded-full border border-white/8 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-white/48"
              animate={
                active && !prefersReducedMotion
                  ? { opacity: [0.42, 1, 0.42] }
                  : { opacity: index === 1 ? 1 : 0.58 }
              }
              transition={{
                duration: 2,
                delay: index * 0.25,
                repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
              }}
            >
              {item}
            </motion.span>
          ))}
        </div>
        <div className="space-y-2.5">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="rounded-xl border border-blue-300/10 bg-blue-300/8 px-3 py-3"
              animate={
                active && !prefersReducedMotion
                  ? { y: [6, 0, 4], opacity: [0.42, 0.92, 0.62] }
                  : { y: 0, opacity: 0.68 }
              }
              transition={{
                duration: 2.8,
                delay: index * 0.2,
                repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
                repeatDelay: 0.8,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
