import { BuildProcessCard } from "@/components/sections/build-process-card";
import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

export function BuildProcessSection() {
  return (
    <section id="how-i-build" className="section-space" aria-labelledby="how-i-build-title">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(19rem,0.72fr)] lg:items-start">
        <MotionReveal>
          <SectionHeading
            eyebrow="How I Build"
            titleId="how-i-build-title"
            title="From messy workflow to trusted AI product system."
            description="This section should tell a hiring manager how I think, not just list steps. I frame the problem, model the workflow, define the system, and ship a loop that learns."
          />
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <aside className="surface-card relative overflow-hidden p-6 sm:p-7">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.12),transparent_32%)]" />
            <div className="relative space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-medium uppercase tracking-[0.24em] text-white/42">
                  {siteConfig.buildFramework.eyebrow}
                </span>
                <h3 className="text-balance text-2xl font-semibold text-white sm:text-[2rem]">
                  {siteConfig.buildFramework.title}
                </h3>
              </div>
              <p className="text-sm leading-6 text-white/66 sm:text-[15px]">
                {siteConfig.buildFramework.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {siteConfig.buildFramework.signals.map((signal) => (
                  <span
                    key={signal}
                    className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/54"
                  >
                    {signal}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </MotionReveal>
      </div>

      <div className="surface-card relative mt-10 overflow-hidden p-5 sm:mt-12 sm:p-7 lg:mt-14 lg:p-8">
        <div className="pointer-events-none absolute inset-0 bg-grid-soft bg-[size:52px_52px] opacity-[0.08] [mask-image:radial-gradient(circle_at_center,white,transparent_88%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.08),transparent_28%)]" />

        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-8">
          <MotionReveal className="h-full">
            <div className="relative h-full overflow-hidden rounded-[1.9rem] border border-white/8 bg-white/[0.03] p-6 sm:p-7">
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(34,211,238,0.06),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(129,140,248,0.08),transparent_32%)]" />
              <div className="relative flex h-full flex-col justify-between gap-8">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <span className="text-xs font-medium uppercase tracking-[0.24em] text-white/42">
                      Workflow to Product
                    </span>
                    <h3 className="text-balance text-3xl font-semibold text-white sm:text-[2.4rem]">
                      Product attention comes from clarity, not volume.
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {siteConfig.buildFramework.flow.map((item, index) => (
                      <div key={item.label} className="relative overflow-hidden rounded-[1.3rem] border border-white/8 bg-white/[0.03] px-4 py-4">
                        {index < siteConfig.buildFramework.flow.length - 1 ? (
                          <div className="pointer-events-none absolute bottom-[-1.25rem] left-6 top-[calc(100%-0.25rem)] w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.6),rgba(129,140,248,0.08))]" />
                        ) : null}
                        <div className="flex items-start gap-4">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-[11px] font-medium uppercase tracking-[0.16em] text-white/58">
                            {item.label}
                          </span>
                          <p className="pt-1 text-sm leading-6 text-white/70">{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {siteConfig.buildFramework.outputs.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[1.3rem] border border-cyan-300/10 bg-cyan-300/6 px-4 py-4"
                    >
                      <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-cyan-100/58">
                        {item.label}
                      </span>
                      <p className="mt-2 text-sm leading-6 text-white/72">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {siteConfig.buildProcess.map((item, index) => (
              <MotionReveal key={item.step} delay={index * 0.08} className="h-full">
                <BuildProcessCard
                  step={item.step}
                  title={item.title}
                  description={item.description}
                  focus={item.focus}
                  unlocks={item.unlocks}
                  index={index}
                />
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
