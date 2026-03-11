import Link from "next/link";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

export function ProjectPreviewGrid() {
  return (
    <section
      id="project-previews"
      className="section-space border-t border-white/8"
      aria-labelledby="project-previews-title"
    >
      <MotionReveal>
        <SectionHeading
          eyebrow="Preview Chapters"
          titleId="project-previews-title"
          title="A scrollytelling frame for the product stories coming next."
          description="Each chapter will expand into a richer narrative layer. For now, the foundation is ready for deeper case-study sections and scroll-driven reveals."
        />
      </MotionReveal>

      <MotionReveal delay={0.12} className="mt-12 lg:mt-16">
        <div className="-mx-4 overflow-x-auto pb-4 pl-4 pr-4 sm:-mx-6 sm:pl-6 sm:pr-6 lg:-mx-10 lg:pl-10 lg:pr-10">
          <div className="grid auto-cols-[84%] grid-flow-col gap-4 sm:auto-cols-[46%] lg:auto-cols-[23rem]">
            {siteConfig.projectPreviews.map((project, index) => (
              <article
                key={project.slug}
                className="group surface-card relative min-h-[21rem] overflow-hidden p-6 transition duration-500 hover:-translate-y-1 hover:border-white/16 hover:bg-white/[0.055]"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(34,211,238,0.5),transparent)] opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.08),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(129,140,248,0.08),transparent_26%)] opacity-80" />
                <div className="relative flex h-full flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white/48">
                        Chapter {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                        {project.status}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                      <p className="max-w-xs text-sm leading-6 text-white/62">{project.summary}</p>
                    </div>
                  </div>

                  {project.href ? (
                    <Link
                      href={project.href}
                      className="inline-flex items-center gap-3 text-sm font-medium text-white/76 transition duration-300 group-hover:text-white"
                    >
                      <span>View Story</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] transition duration-300 group-hover:translate-x-1 group-hover:border-white/20">
                        →
                      </span>
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-3 text-sm font-medium text-white/42">
                      <span>Detailed Story Coming Next</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                        →
                      </span>
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
