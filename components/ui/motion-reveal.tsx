"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { revealTransition } from "@/lib/motion";

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  y?: number;
};

export function MotionReveal({
  children,
  className,
  delay = 0,
  amount = 0.3,
  y = 24,
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={{
        opacity: 0,
        y: prefersReducedMotion ? 0 : y,
        filter: prefersReducedMotion ? "none" : "blur(10px)",
      }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ ...revealTransition, delay }}
    >
      {children}
    </motion.div>
  );
}
