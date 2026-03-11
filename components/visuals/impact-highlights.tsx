"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

function HighlightRow({
  label,
  index,
  base,
  progress,
}: {
  label: string;
  index: number;
  base: number;
  progress: MotionValue<number>;
}) {
  const start = base + index * 0.08;
  const end = start + 0.16;
  const opacity = useTransform(progress, [0, start, end], [0.2, 0.2, 1]);
  const x = useTransform(progress, [start, end], [18, 0]);
  const scaleX = useTransform(progress, [start, end], [0.7, 1]);

  return (
    <motion.div
      style={{ opacity, x }}
      className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
    >
      <div className="flex items-center gap-3">
        <motion.span
          style={{ scaleX, transformOrigin: "left center" }}
          className="h-2 w-12 rounded-full bg-[linear-gradient(90deg,rgba(34,211,238,0.9),rgba(129,140,248,0.7))]"
        />
        <span className="text-sm text-white/76">{label}</span>
      </div>
    </motion.div>
  );
}

function HighlightGroup({
  title,
  items,
  base,
  progress,
}: {
  title: string;
  items: readonly string[];
  base: number;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [base, base + 0.14], [0.2, 1]);
  const y = useTransform(progress, [base, base + 0.14], [20, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="rounded-[1.6rem] border border-white/10 bg-slate-950/58 p-5 backdrop-blur-xl sm:p-6"
    >
      <div className="space-y-4">
        <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
          {title}
        </span>
        <div className="space-y-3">
          {items.map((item, index) => (
            <HighlightRow
              key={item}
              label={item}
              index={index}
              base={base + 0.06}
              progress={progress}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function ImpactHighlights({
  progress,
  targetUsers,
  valueProposition,
}: {
  progress: MotionValue<number>;
  targetUsers: readonly string[];
  valueProposition: readonly string[];
}) {
  return (
    <div className="grid min-h-[24rem] gap-4 sm:min-h-[28rem] lg:min-h-[35rem] lg:gap-5">
      <HighlightGroup
        title="Target Users"
        items={targetUsers}
        base={0.08}
        progress={progress}
      />
      <HighlightGroup
        title="Value Proposition"
        items={valueProposition}
        base={0.42}
        progress={progress}
      />
    </div>
  );
}
