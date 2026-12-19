"use client";

import { motion, useReducedMotion } from "framer-motion";

type FrontierOutpostVisualProps = {
  active: boolean;
};

const kings = [
  { label: "King 1", className: "left-5 top-5" },
  { label: "King 2", className: "right-5 top-5" },
  { label: "King 3", className: "left-5 bottom-5" },
  { label: "King 4", className: "right-5 bottom-5" },
] as const;

export function FrontierOutpostVisual({ active }: FrontierOutpostVisualProps) {
  const prefersReducedMotion = useReducedMotion();
  const animate = active && !prefersReducedMotion;

  return (
    <div className="relative h-full min-h-[12rem] overflow-hidden rounded-[1.6rem] border border-white/8 bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.16),transparent_34%),linear-gradient(180deg,rgba(15,23,42,0.72),rgba(2,6,23,0.84))]">
      <div className="absolute inset-0 bg-grid-soft bg-[size:32px_32px] opacity-[0.1] [mask-image:radial-gradient(circle_at_center,white,transparent_88%)]" />

      <div className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 grid-cols-4 gap-1.5">
        {Array.from({ length: 16 }, (_, index) => (
          <motion.span
            key={index}
            className="h-5 w-5 rounded-md border border-white/10 bg-white/[0.05]"
            animate={
              animate
                ? { opacity: [0.35, index % 3 === 0 ? 1 : 0.55, 0.35] }
                : { opacity: index % 5 === 0 ? 0.9 : 0.45 }
            }
            transition={{
              duration: 2.4,
              delay: (index % 4) * 0.15,
              repeat: animate ? Number.POSITIVE_INFINITY : 0,
            }}
            style={{
              backgroundColor: index % 5 === 0 ? "rgba(244,114,182,0.28)" : undefined,
            }}
          />
        ))}
      </div>

      {kings.map((king, index) => (
        <motion.div
          key={king.label}
          className={`absolute ${king.className} rounded-2xl border border-white/10 bg-slate-950/64 px-3 py-2 backdrop-blur-md`}
          animate={animate ? { y: [0, -4, 0] } : { y: 0 }}
          transition={{
            duration: 2.8,
            delay: index * 0.2,
            repeat: animate ? Number.POSITIVE_INFINITY : 0,
          }}
        >
          <span className="block text-[10px] uppercase tracking-[0.22em] text-white/42">
            {king.label}
          </span>
          <span className="mt-1 block text-sm text-white/72">
            {active ? "Person or agent?" : "Hidden"}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
