import type { CSSProperties, ReactNode } from "react";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { cn } from "@/lib/utils";

type StoryChapterProps = {
  id?: string;
  title: string;
  subtitle: string;
  accentColor: string;
  children: ReactNode;
  className?: string;
};

export function StoryChapter({
  id,
  title,
  subtitle,
  accentColor,
  children,
  className,
}: StoryChapterProps) {
  const style = {
    "--story-accent": accentColor,
  } as CSSProperties;

  return (
    <section
      id={id}
      style={style}
      className={cn(
        "section-space relative scroll-mt-24 border-t border-white/8",
        className,
      )}
      aria-labelledby={`${id ?? "story-chapter"}-title`}
    >
      <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.03] px-5 py-8 shadow-panel backdrop-blur-xl sm:px-7 sm:py-10 lg:px-10 lg:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--story-accent),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.12),transparent_26%)] opacity-20" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--story-accent),transparent)] opacity-70" />
        <div className="relative z-10">
          <MotionReveal amount={0.15} className="max-w-4xl space-y-5">
            <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white/54">
              Chapter 01
            </span>
            <div className="space-y-4">
              <h2
                id={`${id ?? "story-chapter"}-title`}
                className="text-balance max-w-4xl text-4xl font-semibold text-white sm:text-5xl lg:text-[4rem]"
              >
                {title}
              </h2>
              <p className="max-w-3xl text-base text-white/66 sm:text-lg">{subtitle}</p>
            </div>
          </MotionReveal>

          <div className="mt-12 space-y-8 sm:mt-14 sm:space-y-12 lg:mt-16 lg:space-y-16">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
