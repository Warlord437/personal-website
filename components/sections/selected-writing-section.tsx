"use client";

import Link from "next/link";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  selectedWritingIntro,
  selectedWritingPosts,
} from "@/lib/selected-writing";

function WritingCard({
  title,
  href,
  published,
  category,
  summary,
  signal,
  inside,
  accent,
  featured = false,
}: (typeof selectedWritingPosts)[number] & { featured?: boolean }) {
  return (
    <article className="relative h-full overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.04] p-5 shadow-panel backdrop-blur-xl sm:p-6">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at top right, ${accent.glow}, transparent 36%)`,
        }}
      />

      <div className="relative flex h-full flex-col justify-between gap-6">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] text-white/52">
              {category}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/38">
              {published}
            </span>
          </div>

          <div className="space-y-3">
            <h3
              className={`text-balance font-semibold text-white ${
                featured ? "text-2xl sm:text-[2.1rem]" : "text-2xl sm:text-[1.85rem]"
              }`}
            >
              {title}
            </h3>
            <p className="text-sm leading-7 text-white/66 sm:text-[15px]">{summary}</p>
          </div>

          {featured ? (
            <div className="space-y-3">
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/40">
                Inside this breakdown
              </span>
              <div className="grid gap-3 sm:grid-cols-3">
                {inside.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.25rem] border border-white/8 bg-white/[0.03] p-4"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/42">
                      {item.label}
                    </span>
                    <p className="mt-2 text-sm leading-6 text-white/64">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="space-y-4">
          <div
            className="rounded-[1.35rem] border p-4"
            style={{
              borderColor: accent.border,
              background: "rgba(255,255,255,0.03)",
            }}
          >
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
              What this signals
            </span>
            <p className="mt-2 text-sm leading-6 text-white/74">{signal}</p>
          </div>

          <Link
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] px-4 text-sm font-medium text-white transition duration-300 hover:border-white/22 hover:bg-white/[0.1]"
          >
            Read article
          </Link>
        </div>
      </div>
    </article>
  );
}

export function SelectedWritingSection() {
  const [featuredPost, ...supportingPosts] = selectedWritingPosts;

  if (!featuredPost) {
    return null;
  }

  return (
    <section
      id="selected-writing"
      className="section-space border-t border-white/8"
      aria-labelledby="selected-writing-title"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(18rem,0.88fr)] lg:items-start">
        <MotionReveal>
          <SectionHeading
            eyebrow={selectedWritingIntro.eyebrow}
            titleId="selected-writing-title"
            title={selectedWritingIntro.title}
            description={selectedWritingIntro.description}
            className="max-w-2xl"
          />
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="surface-card relative overflow-hidden p-5 sm:p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.08),transparent_28%)]" />
            <div className="relative space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Strategy breakdowns",
                  "Failure analysis",
                  "Product judgment in public",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-[1.25rem] border border-white/8 bg-white/[0.03] p-4"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/36">
                      0{index + 1}
                    </span>
                    <p className="mt-2 text-sm leading-6 text-white/62">{item}</p>
                  </div>
                ))}
              </div>

              <Link
                href={selectedWritingIntro.archiveHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-white/72 transition duration-300 hover:border-white/18 hover:bg-white/[0.08] hover:text-white"
              >
                Visit Substack archive
              </Link>
            </div>
          </div>
        </MotionReveal>
      </div>

      <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-[minmax(0,1.06fr)_minmax(20rem,0.94fr)]">
        <MotionReveal className="h-full">
          <WritingCard {...featuredPost} featured />
        </MotionReveal>

        <div className="grid gap-4">
          {supportingPosts.map((post, index) => (
            <MotionReveal key={post.href} delay={index * 0.08} className="h-full">
              <WritingCard {...post} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
