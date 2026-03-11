"use client";

import { JourneyExperienceMap } from "@/components/journey/journey-experience-map";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { journeyIntro, journeyMilestones } from "@/lib/journey";

export function MyJourneySection() {
  return (
    <section
      id="my-journey"
      className="section-space border-t border-white/8"
      aria-labelledby="my-journey-title"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(20rem,1.02fr)] lg:items-start">
        <MotionReveal>
          <SectionHeading
            eyebrow={journeyIntro.eyebrow}
            titleId="my-journey-title"
            title={journeyIntro.title}
            description={journeyIntro.description}
            className="max-w-2xl"
          />
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="surface-card relative overflow-hidden p-5 sm:p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.08),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(129,140,248,0.08),transparent_30%)]" />
            <div className="relative space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
                  {journeyIntro.boardTitle}
                </span>
                <div className="flex flex-wrap gap-2">
                  {journeyIntro.signals.map((signal) => (
                    <span
                      key={signal}
                      className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/56"
                    >
                      {signal}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {journeyIntro.summary.map((line, index) => (
                  <div
                    key={line}
                    className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] p-4"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/36">
                      0{index + 1}
                    </span>
                    <p className="mt-2 text-sm leading-6 text-white/62 sm:text-[15px]">{line}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>

      <MotionReveal delay={0.1} amount={0.16}>
        <JourneyExperienceMap milestones={journeyMilestones} />
      </MotionReveal>
    </section>
  );
}
