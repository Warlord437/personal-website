import Link from "next/link";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { siteConfig } from "@/lib/site-config";

function FooterLink({ href, label }: { href?: string; label: string }) {
  if (!href) {
    return (
      <span className="text-sm text-white/38" aria-label={`${label} link is not configured yet`}>
        {label}
      </span>
    );
  }

  return (
    <Link
      href={href}
      target={href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined}
      rel={href.startsWith("http") || href.endsWith(".pdf") ? "noreferrer" : undefined}
      className="text-sm text-white/56 transition duration-300 hover:text-white"
    >
      {label}
    </Link>
  );
}

export function FooterCTA() {
  return (
    <footer id="footer-cta" className="section-space pb-12 sm:pb-16">
      <MotionReveal>
        <div className="surface-card overflow-hidden">
          <div className="grid gap-8 p-8 sm:p-10 xl:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] xl:gap-10 xl:p-12">
            <div className="space-y-5">
              <h2 className="text-balance max-w-2xl text-3xl font-semibold text-white sm:text-4xl lg:text-[3.1rem]">
                {siteConfig.footerLine}
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-white/62 sm:text-[15px]">
                {siteConfig.footerNote}
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "AI product strategy",
                  "Technical PM execution",
                  "Workflow-heavy applied AI",
                ].map((line, index) => (
                  <div key={line} className="relative pl-4">
                    <div className="absolute bottom-1 left-0 top-1 w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.7),rgba(129,140,248,0.14))]" />
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/36">
                      0{index + 1}
                    </span>
                    <p className="mt-2 text-sm leading-6 text-white/62">{line}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.65rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-xl sm:p-6">
              <div className="space-y-5">
                <div className="space-y-2">
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                    Reach out
                  </span>
                  <p className="text-sm leading-6 text-white/60">
                    Email is fastest. Resume, GitHub, and LinkedIn are one click away.
                  </p>
                </div>

                <Link
                  href={siteConfig.links.email}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-primary/40 bg-primary/10 px-5 text-sm font-medium text-white shadow-[0_0_30px_rgba(34,211,238,0.12)] transition duration-300 hover:border-primary/60 hover:bg-primary/16"
                >
                  tathagatasaha173@gmail.com
                </Link>

                <div className="flex flex-wrap items-center gap-5">
                  <FooterLink href={siteConfig.links.github} label="GitHub" />
                  <FooterLink href={siteConfig.links.linkedin} label="LinkedIn" />
                  <FooterLink href={siteConfig.links.resume} label="Resume" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </footer>
  );
}
