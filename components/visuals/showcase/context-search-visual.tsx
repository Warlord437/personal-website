"use client";

import { motion, useReducedMotion } from "framer-motion";

type ContextSearchVisualProps = {
  active: boolean;
};

export function ContextSearchVisual({
  active,
}: ContextSearchVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative h-full min-h-[12rem] overflow-hidden rounded-[1.6rem] border border-white/8 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.18),transparent_32%),linear-gradient(180deg,rgba(15,23,42,0.72),rgba(2,6,23,0.84))]">
      <div className="absolute inset-0 bg-grid-soft bg-[size:36px_36px] opacity-[0.08] [mask-image:radial-gradient(circle_at_center,white,transparent_88%)]" />

      {[
        { left: "10%", top: "22%" },
        { left: "26%", top: "12%" },
        { left: "20%", top: "58%" },
        { left: "34%", top: "74%" },
        { left: "40%", top: "40%" },
      ].map((item, index) => (
        <motion.div
          key={`${item.left}-${item.top}`}
          className="absolute rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-white/48 backdrop-blur-md"
          style={{ left: item.left, top: item.top }}
          animate={
            active && !prefersReducedMotion
              ? { y: [0, -8, 0], opacity: [0.48, 0.84, 0.48] }
              : { y: 0, opacity: 0.64 }
          }
          transition={{
            duration: 2.6,
            delay: index * 0.18,
            repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
            repeatDelay: 0.4,
          }}
        >
          file
        </motion.div>
      ))}

      <motion.div
        className="absolute left-[38%] top-[38%] h-20 w-20 rounded-full border border-violet-300/16 bg-violet-300/12 blur-sm"
        animate={
          active && !prefersReducedMotion
            ? { scale: [0.8, 1.18, 0.8], opacity: [0.22, 0.56, 0.22] }
            : { scale: 1, opacity: 0.36 }
        }
        transition={{ duration: 2.4, repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0 }}
      />

      <motion.div
        className="absolute right-4 top-5 w-[11rem] rounded-[1.35rem] border border-white/10 bg-slate-950/62 p-3.5 backdrop-blur-md"
        animate={active ? { y: [6, 0, 4] } : { y: 4 }}
        transition={{ duration: 2.6, repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0 }}
      >
        <div className="space-y-2.5">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5"
              animate={
                active && !prefersReducedMotion
                  ? { opacity: index === 1 ? [0.4, 1, 0.4] : [0.3, 0.66, 0.3] }
                  : { opacity: index === 1 ? 1 : 0.52 }
              }
              transition={{
                duration: 2,
                delay: index * 0.2,
                repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
              }}
            >
              <div
                className={`h-2 rounded-full ${
                  index === 1
                    ? "bg-[linear-gradient(90deg,rgba(139,92,246,0.9),rgba(56,189,248,0.8))]"
                    : "bg-white/12"
                }`}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
