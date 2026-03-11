"use client";

import { motion, useReducedMotion } from "framer-motion";

type MotionMetricPillProps = {
  label: string;
  delay?: number;
};

export function MotionMetricPill({
  label,
  delay = 0,
}: MotionMetricPillProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/56"
    >
      {label}
    </motion.span>
  );
}
