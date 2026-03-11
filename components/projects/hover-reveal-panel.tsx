"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

type HoverRevealPanelProps = {
  active: boolean;
  children: ReactNode;
};

export function HoverRevealPanel({
  active,
  children,
}: HoverRevealPanelProps) {
  return (
    <AnimatePresence initial={false}>
      {active ? (
        <motion.div
          initial={{ opacity: 0, height: 0, y: 12, filter: "blur(10px)" }}
          animate={{ opacity: 1, height: "auto", y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, height: 0, y: 8, filter: "blur(8px)" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
