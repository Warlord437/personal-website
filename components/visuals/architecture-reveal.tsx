"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useTransform,
  type MotionValue,
} from "framer-motion";

import { CitationCard } from "@/components/visuals/citation-card";

type ArchitectureLens = {
  id: string;
  label: string;
  focusSteps: readonly number[];
  prompt: string;
  visualCaption: string;
};

type ArchitectureRevealProps = {
  progress: MotionValue<number>;
  steps: readonly string[];
  citation: {
    label: string;
    fileName: string;
    lineReference: string;
    explanation: string;
  };
  activeLens?: ArchitectureLens;
};

function ArchitectureStepNode({
  label,
  index,
  total,
  progress,
  active,
}: {
  label: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
}) {
  const start = 0.08 + index * (0.58 / total);
  const end = start + 0.16;
  const opacity = useTransform(progress, [0, start, end], [0.24, 0.24, 1]);
  const y = useTransform(progress, [start, end], [16, 0]);
  const scale = useTransform(progress, [start, end], [0.96, 1]);
  const glowOpacity = useTransform(progress, [start, end], [0, active ? 0.28 : 0.12]);
  const glowColor = useMotionTemplate`rgba(34, 211, 238, ${glowOpacity})`;

  return (
    <motion.div style={{ opacity, y, scale }} className="relative w-full">
      <motion.div
        style={{ backgroundColor: glowColor }}
        className="pointer-events-none absolute inset-2 rounded-[1.35rem] blur-2xl"
      />
      <div
        className="relative flex items-center gap-4 rounded-[1.35rem] border px-4 py-4 backdrop-blur-md transition duration-300"
        style={{
          borderColor: active ? "rgba(103, 232, 249, 0.22)" : "rgba(255,255,255,0.1)",
          background: active ? "rgba(10, 24, 36, 0.8)" : "rgba(2, 6, 23, 0.58)",
        }}
      >
        <span
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border text-sm font-semibold"
          style={{
            borderColor: active ? "rgba(103, 232, 249, 0.3)" : "rgba(103, 232, 249, 0.18)",
            background: active ? "rgba(34,211,238,0.14)" : "rgba(34,211,238,0.08)",
            color: "rgb(236, 254, 255)",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span
          className="text-sm font-medium tracking-[0.02em] sm:text-[15px]"
          style={{ color: active ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,0.8)" }}
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}

function ArchitectureConnector({
  index,
  total,
  progress,
  active,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
}) {
  const start = 0.12 + index * (0.58 / total);
  const end = start + 0.15;
  const opacity = useTransform(progress, [start, end], [0.2, active ? 0.92 : 0.48]);
  const pathLength = useTransform(progress, [start, end], [0, 1]);

  return (
    <svg aria-hidden viewBox="0 0 24 44" className="h-11 w-6">
      <motion.path
        d="M12 4 L12 40"
        stroke={active ? "rgb(34,211,238)" : "rgb(103,232,249)"}
        strokeOpacity={active ? 0.95 : 0.45}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        style={{ opacity, pathLength }}
      />
    </svg>
  );
}

export function ArchitectureReveal({
  progress,
  steps,
  citation,
  activeLens,
}: ArchitectureRevealProps) {
  const resolvedLens =
    activeLens ??
    ({
      id: "system-default",
      label: "System",
      focusSteps: steps.map((_, index) => index),
      prompt: "Follow how the repository becomes a grounded answer.",
      visualCaption:
        "The system assembles structure, context, and reasoning before the answer reaches the user.",
    } satisfies ArchitectureLens);
  const citationOpacity = useTransform(progress, [0.68, 0.9], [0, 1]);
  const citationY = useTransform(progress, [0.68, 0.9], [28, 0]);
  const focusSet = new Set(resolvedLens.focusSteps);

  return (
    <div className="grid gap-4 lg:grid-rows-[1fr_auto]">
      <div className="rounded-[1.6rem] border border-white/8 bg-white/[0.03] px-4 py-5 sm:px-5 sm:py-6">
        <div className="mb-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/44">
              Repo system walkthrough
            </span>
            <motion.span
              key={resolvedLens.id}
              initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex rounded-full border border-cyan-300/14 bg-cyan-300/10 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-cyan-50/82"
            >
              {resolvedLens.label} focus
            </motion.span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${resolvedLens.id}-prompt`}
              initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -6, filter: "blur(8px)" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-5"
            >
              <div className="absolute bottom-1 left-0 top-1 w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.72),rgba(129,140,248,0.18))]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
                User prompt
              </span>
              <p className="mt-3 text-sm leading-7 text-white/74 sm:text-[15px]">{resolvedLens.prompt}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-col items-center">
          {steps.map((step, index) => (
            <div key={step} className="flex w-full flex-col items-center">
              <ArchitectureStepNode
                label={step}
                index={index}
                total={steps.length}
                progress={progress}
                active={focusSet.has(index)}
              />
              {index < steps.length - 1 ? (
                <ArchitectureConnector
                  index={index}
                  total={steps.length}
                  progress={progress}
                  active={focusSet.has(index) || focusSet.has(index + 1)}
                />
              ) : null}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={`${resolvedLens.id}-caption`}
            initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(8px)" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 border-t border-white/8 pt-4 text-sm leading-6 text-white/60"
          >
            {resolvedLens.visualCaption}
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.div style={{ opacity: citationOpacity, y: citationY }}>
        <CitationCard {...citation} />
      </motion.div>
    </div>
  );
}
