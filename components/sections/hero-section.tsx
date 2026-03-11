"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { PageShell } from "@/components/layout/page-shell";
import { PillBadge } from "@/components/ui/pill-badge";
import { AnimatedGraphBackdrop } from "@/components/visual/animated-graph-backdrop";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const floatingPills = [
  { label: "RAG", className: "left-[4%] top-[14%] lg:left-[56%] lg:top-[10%]", delay: 0 },
  {
    label: "AI Agents",
    className: "right-[4%] top-[18%] lg:right-[2%] lg:top-[16%]",
    delay: 0.15,
  },
  {
    label: "Retrieval",
    className: "left-[8%] bottom-[22%] lg:left-[50%] lg:bottom-[18%]",
    delay: 0.25,
  },
  {
    label: "Product Strategy",
    className: "right-[8%] bottom-[18%] lg:right-[8%] lg:bottom-[20%]",
    delay: 0.35,
  },
  {
    label: "System Design",
    className: "left-[28%] top-[54%] lg:left-[66%] lg:top-[60%]",
    delay: 0.45,
  },
  {
    label: "Experimentation",
    className: "right-[18%] top-[56%] lg:right-[18%] lg:top-[56%]",
    delay: 0.55,
  },
] as const;

const actionClasses =
  "inline-flex min-h-12 items-center justify-center rounded-full border px-5 text-sm font-medium tracking-[0.01em] transition duration-300";

function HeroSignalCard({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative overflow-hidden pl-5">
      <div className="absolute bottom-1 left-0 top-1 w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.78),rgba(129,140,248,0.16))]" />
      <div className="space-y-2.5">
        <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
          {eyebrow}
        </span>
        <h3 className="text-balance text-lg font-semibold text-white sm:text-[1.15rem]">
          {title}
        </h3>
        <p className="text-sm leading-6 text-white/64">{description}</p>
      </div>
    </div>
  );
}

function PortfolioPathItem({
  href,
  eyebrow,
  title,
  description,
}: {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Link href={href} className="group relative overflow-hidden pl-5">
      <div className="absolute bottom-1 left-0 top-1 w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.78),rgba(129,140,248,0.16))] transition-opacity duration-300 group-hover:opacity-100" />
      <div className="space-y-2.5">
        <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
          {eyebrow}
        </span>
        <div className="space-y-1.5">
          <h3 className="text-sm font-semibold text-white/84 transition-colors duration-300 group-hover:text-white sm:text-[0.98rem]">
            {title}
          </h3>
          <p className="text-sm leading-6 text-white/56 transition-colors duration-300 group-hover:text-white/68">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}

function ActionChip({
  href,
  label,
  priority = "secondary",
}: {
  href?: string;
  label: string;
  priority?: "primary" | "secondary";
}) {
  if (!href) {
    return (
      <button
        type="button"
        disabled
        aria-label={`${label} link is not configured yet`}
        className={cn(
          actionClasses,
          "cursor-default border-white/10 bg-white/[0.03] text-white/44",
          priority === "primary" &&
            "border-primary/30 bg-primary/10 text-white/65 shadow-[0_0_24px_rgba(56,189,248,0.08)]",
        )}
      >
        {label}
      </button>
    );
  }

  const external = href.startsWith("http") || href.endsWith(".pdf");

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={cn(
        actionClasses,
        priority === "primary"
          ? "border-primary/40 bg-primary/12 text-white shadow-[0_0_30px_rgba(34,211,238,0.12)] hover:border-primary/60 hover:bg-primary/18"
          : "border-white/12 bg-white/[0.03] text-white/78 hover:border-white/22 hover:bg-white/[0.06] hover:text-white",
      )}
    >
      {label}
    </Link>
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="top" className="relative min-h-[108svh]" aria-labelledby="hero-title">
      <div className="sticky top-0 flex min-h-svh items-center py-8">
        <PageShell className="relative py-16 sm:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,38rem)] lg:gap-16">
            <div className="relative z-20 max-w-3xl space-y-8">
              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <PillBadge className="bg-white/[0.06] text-white/82">
                  AI Product Portfolio
                </PillBadge>
                <div className="space-y-5">
                  <span className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-white/46">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-glow" />
                    {siteConfig.name}
                  </span>
                  <h1
                    id="hero-title"
                    className="text-balance max-w-4xl text-[clamp(3.2rem,8vw,7rem)] font-semibold leading-[0.94] text-white"
                  >
                    {siteConfig.title}
                  </h1>
                  <p className="text-balance max-w-2xl text-lg text-white/70 sm:text-xl">
                    {siteConfig.statement}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-3"
              >
                <ActionChip href={siteConfig.links.projects} label="View Projects" priority="primary" />
                <ActionChip href={siteConfig.links.resume} label="Resume" />
                <ActionChip href={siteConfig.links.github} label="GitHub" />
                <ActionChip href={siteConfig.links.linkedin} label="LinkedIn" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3 text-sm text-white/52"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-white/64">
                  <span className="h-2 w-2 rounded-full bg-accent shadow-glow" />
                  Open to AI Product Manager and Technical PM roles
                </span>
                <span className="hidden h-px w-10 bg-white/10 sm:block" />
                <span className="max-w-xl text-sm leading-6 text-white/56">
                  Best for teams where product value depends on workflow clarity, system design, and trustworthy AI behavior.
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 border-t border-white/8 pt-6 sm:grid-cols-3"
              >
                {siteConfig.heroSignals.map((signal) => (
                  <HeroSignalCard
                    key={signal.title}
                    eyebrow={signal.eyebrow}
                    title={signal.title}
                    description={signal.description}
                  />
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-2.5 lg:hidden"
              >
                {siteConfig.keywordPills.map((pill) => (
                  <PillBadge key={pill}>{pill}</PillBadge>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-white/8 pt-6"
              >
                <div className="grid gap-5 sm:grid-cols-3">
                  {siteConfig.reviewPath.map((step) => (
                    <PortfolioPathItem
                      key={step.title}
                      href={step.href}
                      eyebrow={step.eyebrow}
                      title={step.title}
                      description={step.description}
                    />
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.98, y: prefersReducedMotion ? 0 : 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <AnimatedGraphBackdrop />
            </motion.div>
          </div>

          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {floatingPills.map((pill) => (
              <motion.div
                key={pill.label}
                className={cn("absolute", pill.className)}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.9 }
                    : {
                        opacity: 0.9,
                        y: [0, -10, 0],
                      }
                }
                transition={{
                  duration: 8,
                  delay: pill.delay,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <PillBadge>{pill.label}</PillBadge>
              </motion.div>
            ))}
          </div>
        </PageShell>
      </div>
    </section>
  );
}
