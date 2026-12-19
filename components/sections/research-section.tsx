import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { researchIntro, researchQuestions, researchWork } from "@/lib/research";

export function ResearchSection() {
  return (
    <section
      id="research"
      className="section-space border-t border-white/8"
      aria-labelledby="research-title"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(18rem,0.88fr)] lg:items-start">
        <MotionReveal>
          <SectionHeading
            eyebrow={researchIntro.eyebrow}
            titleId="research-title"
            title={researchIntro.title}
            description={researchIntro.description}
            className="max-w-2xl"
          />
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="surface-card relative overflow-hidden p-5 sm:p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.08),transparent_28%)]" />
            <div className="relative space-y-4">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
                Questions I am working on
              </span>
              <ol className="space-y-3">
                {researchQuestions.map((question, index) => (
                  <li
                    key={question}
                    className="rounded-[1.25rem] border border-white/8 bg-white/[0.03] p-4"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/36">
                      0{index + 1}
                    </span>
                    <p className="mt-2 text-sm leading-6 text-white/70 sm:text-[15px]">{question}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </MotionReveal>
      </div>

      <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-2">
        {researchWork.map((work, index) => (
          <MotionReveal key={work.title} delay={0.06 * index}>
            <article className="relative h-full overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-5 shadow-panel backdrop-blur-xl sm:p-6">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at top right, ${work.accent.glow}, transparent 36%)`,
                }}
              />
              <div className="relative space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className="inline-flex rounded-full border bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-white/60"
                    style={{ borderColor: work.accent.border }}
                  >
                    {work.kind}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/42">
                    {work.status}
                  </span>
                </div>
                <h3 className="text-balance text-xl font-semibold text-white sm:text-2xl">
                  {work.title}
                </h3>
                <p className="text-sm leading-7 text-white/66 sm:text-[15px]">{work.summary}</p>
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
