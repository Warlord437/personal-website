"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";

function PrincipleCard({
  label,
  index,
  progress,
}: {
  label: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.08 + index * 0.14;
  const end = start + 0.16;
  const opacity = useTransform(progress, [0, start, end], [0.22, 0.22, 1]);
  const x = useTransform(progress, [start, end], [22, 0]);
  const y = useTransform(progress, [start, end], [14, 0]);

  return (
    <motion.div
      style={{ opacity, x, y }}
      className="relative flex items-start gap-4 rounded-[1.45rem] border border-white/10 bg-slate-950/58 p-4 backdrop-blur-xl sm:p-5"
    >
      <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-cyan-300/16 bg-cyan-300/10 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-50">
        {String(index + 1).padStart(2, "0")}
      </span>
      <p className="text-sm leading-6 text-white/74">{label}</p>
    </motion.div>
  );
}

export function ReflectionPrinciples({
  progress,
  bullets,
}: {
  progress: MotionValue<number>;
  bullets: readonly string[];
}) {
  const lineScale = useTransform(progress, [0.06, 0.72], [0, 1]);

  return (
    <div className="relative min-h-[24rem] rounded-[1.6rem] border border-white/8 bg-white/[0.03] px-4 py-6 sm:min-h-[28rem] sm:px-5 lg:min-h-[35rem]">
      <div className="absolute bottom-10 left-8 top-10 w-px bg-white/10">
        <motion.div
          style={{ scaleY: lineScale, transformOrigin: "top center" }}
          className="h-full w-full bg-[linear-gradient(180deg,rgba(34,211,238,0.82),rgba(129,140,248,0.72))]"
        />
      </div>
      <div className="relative ml-8 flex flex-col gap-4">
        {bullets.map((bullet, index) => (
          <PrincipleCard key={bullet} label={bullet} index={index} progress={progress} />
        ))}
      </div>
    </div>
  );
}
