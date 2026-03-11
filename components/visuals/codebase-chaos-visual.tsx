"use client";

import { motion, useMotionTemplate, useTransform, type MotionValue } from "framer-motion";

const floatingCards = [
  {
    label: "packages/",
    position: "left-[6%] top-[10%]",
    x: [-20, 10, -6],
    y: [0, -20, -12],
    rotate: [-8, -2, -6],
    delayClass: "[animation-delay:0s]",
  },
  {
    label: "README",
    position: "right-[12%] top-[14%]",
    x: [16, -8, 10],
    y: [-10, 14, 6],
    rotate: [7, 3, 5],
    delayClass: "[animation-delay:1.2s]",
  },
  {
    label: "routes/",
    position: "left-[14%] top-[38%]",
    x: [-12, 18, 6],
    y: [12, -6, 4],
    rotate: [-6, 5, 0],
    delayClass: "[animation-delay:2.1s]",
  },
  {
    label: "docs/",
    position: "right-[6%] top-[40%]",
    x: [18, -4, 12],
    y: [0, 16, 8],
    rotate: [10, -2, 6],
    delayClass: "[animation-delay:3.4s]",
  },
  {
    label: "tests/",
    position: "left-[18%] bottom-[16%]",
    x: [-8, 20, 8],
    y: [4, -12, 2],
    rotate: [-4, 4, 0],
    delayClass: "[animation-delay:4.5s]",
  },
  {
    label: "deps",
    position: "right-[16%] bottom-[14%]",
    x: [14, -16, 4],
    y: [8, 18, 10],
    rotate: [5, -6, -2],
    delayClass: "[animation-delay:5.5s]",
  },
] as const;

function FloatingCodeCard({
  label,
  position,
  progress,
  xRange,
  yRange,
  rotateRange,
  delayClass,
}: {
  label: string;
  position: string;
  progress: MotionValue<number>;
  xRange: readonly [number, number, number];
  yRange: readonly [number, number, number];
  rotateRange: readonly [number, number, number];
  delayClass: string;
}) {
  const x = useTransform(progress, [0, 0.45, 1], [...xRange]);
  const y = useTransform(progress, [0, 0.45, 1], [...yRange]);
  const rotate = useTransform(progress, [0, 0.5, 1], [...rotateRange]);
  const opacity = useTransform(progress, [0, 0.2, 1], [0.45, 0.82, 0.62]);
  const borderOpacity = useTransform(progress, [0, 1], [0.08, 0.18]);
  const borderColor = useMotionTemplate`rgba(255, 255, 255, ${borderOpacity})`;

  return (
    <motion.div
      style={{ x, y, rotate, opacity, borderColor }}
      className={`absolute ${position} animate-float rounded-2xl border bg-white/[0.05] px-4 py-3 text-sm font-medium tracking-[0.02em] text-white/76 shadow-[0_12px_30px_rgba(2,6,23,0.28)] backdrop-blur-md ${delayClass}`}
    >
      {label}
    </motion.div>
  );
}

function DependencyNode({
  x,
  y,
  size,
  progress,
}: {
  x: string;
  y: string;
  size: string;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [0, 0.2, 1], [0.22, 0.5, 0.36]);
  const scale = useTransform(progress, [0, 1], [0.8, 1]);

  return (
    <motion.span
      style={{ opacity, scale }}
      className={`absolute ${x} ${y} ${size} rounded-full border border-cyan-300/22 bg-cyan-300/12 shadow-[0_0_20px_rgba(34,211,238,0.18)]`}
    />
  );
}

export function CodebaseChaosVisual({ progress }: { progress: MotionValue<number> }) {
  const pulseOpacity = useTransform(progress, [0.2, 0.75, 1], [0.08, 0.4, 0.18]);
  const pulseScale = useTransform(progress, [0, 1], [0.8, 1.12]);
  const beamOpacity = useTransform(progress, [0.38, 0.82], [0, 0.85]);

  return (
    <div className="relative flex min-h-[24rem] items-center justify-center overflow-hidden rounded-[1.6rem] border border-white/8 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent_40%),linear-gradient(180deg,rgba(15,23,42,0.72),rgba(2,6,23,0.78))] sm:min-h-[28rem] lg:min-h-[35rem]">
      <div className="absolute inset-0 bg-grid-soft bg-[size:52px_52px] opacity-[0.12] [mask-image:radial-gradient(circle_at_center,white,transparent_88%)]" />

      <svg
        aria-hidden
        viewBox="0 0 520 520"
        className="absolute inset-0 h-full w-full opacity-50"
      >
        <defs>
          <linearGradient id="chaos-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(103,232,249)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="rgb(167,139,250)" stopOpacity="0.24" />
          </linearGradient>
        </defs>
        <path
          d="M122 132 C180 220, 240 124, 284 186 S390 286, 438 220"
          stroke="url(#chaos-line)"
          strokeWidth="1.2"
          strokeDasharray="4 8"
          fill="none"
        />
        <path
          d="M86 318 C160 244, 260 348, 318 288 S398 220, 442 334"
          stroke="url(#chaos-line)"
          strokeWidth="1.2"
          strokeDasharray="4 10"
          fill="none"
        />
        <path
          d="M158 412 C220 348, 302 430, 370 386"
          stroke="url(#chaos-line)"
          strokeWidth="1.2"
          strokeDasharray="5 8"
          fill="none"
        />
      </svg>

      <motion.div
        style={{ opacity: pulseOpacity, scale: pulseScale }}
        className="absolute h-44 w-44 rounded-full border border-cyan-300/14 bg-cyan-300/10 blur-2xl"
      />
      <motion.div
        style={{ opacity: beamOpacity }}
        className="absolute inset-y-[12%] left-1/2 w-px -translate-x-1/2 bg-[linear-gradient(180deg,transparent,rgba(34,211,238,0.8),transparent)]"
      />

      {floatingCards.map((card) => (
        <FloatingCodeCard
          key={card.label}
          label={card.label}
          position={card.position}
          progress={progress}
          xRange={card.x}
          yRange={card.y}
          rotateRange={card.rotate}
          delayClass={card.delayClass}
        />
      ))}

      <DependencyNode x="left-[22%]" y="top-[22%]" size="h-2.5 w-2.5" progress={progress} />
      <DependencyNode x="left-[36%]" y="top-[48%]" size="h-3 w-3" progress={progress} />
      <DependencyNode x="right-[26%]" y="top-[30%]" size="h-2.5 w-2.5" progress={progress} />
      <DependencyNode x="right-[30%]" y="bottom-[20%]" size="h-3 w-3" progress={progress} />
      <DependencyNode x="left-[30%]" y="bottom-[26%]" size="h-2 w-2" progress={progress} />

      <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/8 bg-slate-950/55 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/44">
            Repo context
          </span>
          <span className="text-xs text-white/38">Fragmented, unclear, slow to parse</span>
        </div>
      </div>
    </div>
  );
}
