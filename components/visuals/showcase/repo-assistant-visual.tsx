"use client";

import { motion, useReducedMotion } from "framer-motion";

type RepoAssistantVisualProps = {
  active: boolean;
};

export function RepoAssistantVisual({
  active,
}: RepoAssistantVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  const nodes = [
    { x: 64, y: 56, size: 6 },
    { x: 156, y: 42, size: 5 },
    { x: 256, y: 94, size: 7 },
    { x: 112, y: 168, size: 5 },
    { x: 232, y: 186, size: 6 },
    { x: 308, y: 142, size: 5 },
    { x: 204, y: 260, size: 7 },
  ] as const;

  return (
    <div className="relative h-full min-h-[12rem] overflow-hidden rounded-[1.6rem] border border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_32%),linear-gradient(180deg,rgba(15,23,42,0.75),rgba(2,6,23,0.84))]">
      <div className="absolute inset-0 bg-grid-soft bg-[size:42px_42px] opacity-[0.12] [mask-image:radial-gradient(circle_at_center,white,transparent_88%)]" />

      <svg viewBox="0 0 360 290" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="repo-grid-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(103,232,249)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="rgb(167,139,250)" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        {[
          "M64 56 L156 42",
          "M156 42 L256 94",
          "M64 56 L112 168",
          "M112 168 L232 186",
          "M256 94 L308 142",
          "M232 186 L204 260",
          "M112 168 L204 260",
          "M256 94 L232 186",
        ].map((path, index) => (
          <motion.path
            key={path}
            d={path}
            stroke="url(#repo-grid-line)"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0.2, opacity: 0.18 }}
            animate={
              active && !prefersReducedMotion
                ? { pathLength: [0.2, 1, 1], opacity: [0.18, 0.62, 0.36] }
                : { pathLength: 1, opacity: 0.3 }
            }
            transition={{
              duration: 2.4,
              delay: index * 0.08,
              repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
              repeatDelay: 1.1,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {nodes.map((node, index) => (
        <motion.div
          key={`${node.x}-${node.y}`}
          className="absolute rounded-full border border-cyan-200/18 bg-cyan-300/18 shadow-[0_0_24px_rgba(34,211,238,0.24)]"
          style={{
            left: node.x,
            top: node.y,
            width: node.size * 2,
            height: node.size * 2,
          }}
          animate={
            active && !prefersReducedMotion
              ? { scale: [1, 1.22, 1], opacity: [0.5, 1, 0.5] }
              : { scale: 1, opacity: 0.7 }
          }
          transition={{
            duration: 2.2,
            delay: index * 0.1,
            repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0,
            repeatDelay: 0.8,
          }}
        />
      ))}

      <motion.div
        className="absolute left-4 top-4 rounded-2xl border border-white/10 bg-slate-950/56 px-3.5 py-3 backdrop-blur-md"
        animate={
          active && !prefersReducedMotion
            ? { x: [0, 4, 0], opacity: [0.7, 1, 0.7] }
            : { x: 0, opacity: 0.82 }
        }
        transition={{ duration: 3.2, repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0 }}
      >
        <span className="text-[11px] uppercase tracking-[0.22em] text-white/42">
          repo graph
        </span>
      </motion.div>

      <motion.div
        className="absolute bottom-4 right-4 w-[12rem] rounded-2xl border border-cyan-300/12 bg-slate-950/72 p-3.5 backdrop-blur-md"
        initial={{ opacity: 0.72, y: 8 }}
        animate={
          active && !prefersReducedMotion
            ? { opacity: [0.72, 1, 0.82], y: [8, 0, 4] }
            : { opacity: 0.82, y: 4 }
        }
        transition={{ duration: 2.6, repeat: active && !prefersReducedMotion ? Number.POSITIVE_INFINITY : 0 }}
      >
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.22em] text-cyan-100/58">
            citation
          </span>
          <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-xs text-white/76">
            repository-index.ts
          </div>
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(2,6,23,0.86))]" />
    </div>
  );
}
