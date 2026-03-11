"use client";

import type { ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  active?: boolean;
  accentGlow: string;
  accentBorder: string;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
  onClick?: () => void;
};

export function SpotlightCard({
  children,
  className,
  active = false,
  accentGlow,
  accentBorder,
  onPointerEnter,
  onPointerLeave,
  onClick,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(160);
  const mouseY = useMotionValue(120);
  const rotateX = useSpring(0, { stiffness: 180, damping: 24, mass: 0.3 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 24, mass: 0.3 });

  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, ${accentGlow}, transparent 72%)`;

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== "mouse") {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    mouseX.set(x);
    mouseY.set(y);

    rotateX.set(((bounds.height / 2 - y) / bounds.height) * 8);
    rotateY.set(((x - bounds.width / 2) / bounds.width) * 8);
  }

  function handlePointerLeave() {
    if (!prefersReducedMotion) {
      rotateX.set(0);
      rotateY.set(0);
    }

    onPointerLeave?.();
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerEnter={onPointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={onClick}
      style={
        prefersReducedMotion
          ? { transformPerspective: 1200 }
          : { rotateX, rotateY, transformPerspective: 1200 }
      }
      className={cn("relative h-full w-full transform-gpu", className)}
    >
      <div className="absolute inset-0 rounded-[1.9rem] border border-white/10 bg-white/[0.04] shadow-panel backdrop-blur-xl" />
      <motion.div
        style={{ backgroundImage: spotlight }}
        className="pointer-events-none absolute inset-0 rounded-[1.9rem]"
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-[1.9rem]"
        style={{
          border: `1px solid ${active ? accentBorder : "rgba(255,255,255,0.08)"}`,
        }}
      />
      <div
        className={cn(
          "relative h-full overflow-hidden rounded-[1.9rem]",
          active && "shadow-[0_0_70px_rgba(8,15,32,0.4)]",
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}
