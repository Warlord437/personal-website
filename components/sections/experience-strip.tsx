import { MotionMetricPill } from "@/components/projects/motion-metric-pill";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { journeyIntro } from "@/lib/journey";

export function ExperienceStrip() {
  return (
    <section className="border-t border-white/8 py-12 sm:py-16" aria-labelledby="experience-strip-title">
      <MotionReveal>
        <div className="surface-card overflow-hidden px-5 py-6 sm:px-7 sm:py-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <span
                id="experience-strip-title"
                className="text-xs font-medium uppercase tracking-[0.22em] text-white/42"
              >
                Experience Signal
              </span>
              <p className="max-w-2xl text-sm text-white/60">
                AI products, retrieval systems, and technical product work presented in a
                format recruiters can scan quickly.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {journeyIntro.signals.map((signal, index) => (
                <MotionMetricPill key={signal} label={signal} delay={index * 0.05} />
              ))}
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
