"use client";

import { motion, useMotionTemplate, useTransform, type MotionValue } from "framer-motion";

import type { RepoAssistantTradeoff } from "@/lib/story/repo-assistant-ai";

function TradeoffCard({
  item,
  index,
  progress,
}: {
  item: RepoAssistantTradeoff;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.08 + index * 0.18;
  const end = start + 0.18;
  const opacity = useTransform(progress, [0, start, end], [0.2, 0.2, 1]);
  const y = useTransform(progress, [start, end], [28, 0]);
  const x = useTransform(progress, [start, end], [index % 2 === 0 ? -18 : 18, 0]);
  const scale = useTransform(progress, [start, end], [0.95, 1]);
  const glowOpacity = useTransform(progress, [start, end], [0, 0.18]);
  const glow = useMotionTemplate`rgba(34, 211, 238, ${glowOpacity})`;

  return (
    <motion.article
      style={{ opacity, y, x, scale }}
      className="relative rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5 shadow-[0_20px_55px_rgba(2,6,23,0.45)] backdrop-blur-xl sm:p-6"
    >
      <motion.div
        style={{ backgroundColor: glow }}
        className="pointer-events-none absolute inset-3 rounded-[1.2rem] blur-2xl"
      />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
            Decision {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-300/80 shadow-glow" />
        </div>
        <h4 className="text-2xl font-semibold text-white">{item.title}</h4>
        <div className="space-y-2">
          {item.reasons.map((reason) => (
            <div key={reason} className="flex items-start gap-3 text-sm text-white/68">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
              <span>{reason}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function TradeoffStack({
  progress,
  cards,
}: {
  progress: MotionValue<number>;
  cards: readonly RepoAssistantTradeoff[];
}) {
  return (
    <div className="flex min-h-[24rem] flex-col justify-center gap-4 sm:min-h-[28rem] lg:min-h-[35rem] lg:gap-5">
      {cards.map((item, index) => (
        <TradeoffCard key={item.title} item={item} index={index} progress={progress} />
      ))}
    </div>
  );
}
