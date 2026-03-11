"use client";

import type { CSSProperties, ReactNode } from "react";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  type MotionValue,
} from "framer-motion";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { cn } from "@/lib/utils";

type StorySceneProps = {
  id?: string;
  label: string;
  title: string;
  description: ReactNode;
  accentColor: string;
  renderVisual: (progress: MotionValue<number>) => ReactNode;
  children?: ReactNode;
  className?: string;
};

export function StoryScene({
  id,
  label,
  title,
  description,
  accentColor,
  renderVisual,
  children,
  className,
}: StorySceneProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 20%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    mass: 0.28,
  });

  const style = {
    "--story-scene-accent": accentColor,
  } as CSSProperties;

  return (
    <section
      ref={ref}
      id={id}
      style={style}
      className={cn("relative min-h-[115svh] scroll-mt-24 py-6 lg:py-10", className)}
    >
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.86fr)_minmax(23rem,0.94fr)] lg:gap-14">
        <div className="relative z-10 max-w-2xl space-y-6 lg:py-16">
          <MotionReveal amount={0.15} className="space-y-5">
            <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white/50">
              {label}
            </span>
            <div className="space-y-4">
              <h3 className="text-balance text-3xl font-semibold text-white sm:text-4xl lg:text-[3.1rem]">
                {title}
              </h3>
              <div className="space-y-4 text-base text-white/66 sm:text-lg">{description}</div>
            </div>
          </MotionReveal>

          {children}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <motion.div
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-panel backdrop-blur-xl sm:p-5 lg:min-h-[38rem]"
            initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--story-scene-accent),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.12),transparent_28%)] opacity-20" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--story-scene-accent),transparent)] opacity-70" />
            <div className="relative z-10">{renderVisual(progress)}</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
