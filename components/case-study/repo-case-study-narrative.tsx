"use client";

import { AnimatePresence, motion } from "framer-motion";

import type {
  RepoAssistantLens,
  RepoAssistantLensId,
  RepoAssistantOverviewItem,
} from "@/lib/story/repo-assistant-ai";
import { cn } from "@/lib/utils";

type RepoCaseStudyNarrativeProps = {
  overview: readonly RepoAssistantOverviewItem[];
  lenses: readonly RepoAssistantLens[];
  activeLensId: RepoAssistantLensId;
  onSelect: (id: RepoAssistantLensId) => void;
  steps: readonly string[];
  targetUsers: readonly string[];
};

export function RepoCaseStudyNarrative({
  overview,
  lenses,
  activeLensId,
  onSelect,
  steps,
  targetUsers,
}: RepoCaseStudyNarrativeProps) {
  const activeLens = lenses.find((lens) => lens.id === activeLensId) ?? lenses[0];
  const focusSteps = activeLens.focusSteps.map((index) => steps[index]).filter(Boolean);

  return (
    <div className="surface-card relative overflow-hidden p-5 sm:p-6 lg:p-7">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.08),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(129,140,248,0.08),transparent_30%)]" />

      <div className="relative space-y-6">
        <div className="grid gap-3 lg:grid-cols-3">
          {overview.map((item) => (
            <div
              key={item.label}
              className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] px-4 py-4 backdrop-blur-md"
            >
              <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                {item.label}
              </span>
              <p className="mt-2 text-sm font-medium text-white/84">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-white/58">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-7">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 no-scrollbar xl:mx-0 xl:block xl:space-y-2 xl:overflow-visible xl:px-0">
            {lenses.map((lens) => {
              const active = lens.id === activeLensId;

              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => onSelect(lens.id)}
                  className={cn(
                    "relative min-w-fit rounded-full border px-4 py-2.5 text-left text-xs font-medium uppercase tracking-[0.22em] transition duration-300 xl:flex xl:w-full xl:items-center xl:justify-between xl:rounded-[1.1rem] xl:px-4 xl:py-3",
                    active
                      ? "border-cyan-300/20 bg-cyan-300/10 text-white"
                      : "border-white/10 bg-white/[0.03] text-white/50 hover:border-white/16 hover:text-white/82",
                  )}
                >
                  <span>{lens.label}</span>
                  <span
                    className={cn(
                      "ml-3 inline-flex h-2 w-2 rounded-full xl:ml-0",
                      active ? "bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.34)]" : "bg-white/18",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeLens.id}
              initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-white/42">
                  {activeLens.label} Lens
                </span>
                <div className="space-y-3">
                  <h3 className="max-w-2xl text-balance text-2xl font-semibold text-white sm:text-[2.15rem]">
                    {activeLens.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-7 text-white/68 sm:text-[15px]">
                    {activeLens.body}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {activeLens.bullets.map((bullet, index) => (
                  <div key={bullet} className="relative overflow-hidden pl-5">
                    <div className="absolute bottom-1 top-1 left-0 w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.75),rgba(129,140,248,0.18))]" />
                    <div className="space-y-2">
                      <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/36">
                        0{index + 1}
                      </span>
                      <p className="text-sm leading-6 text-white/72">{bullet}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                  Pipeline focus
                </span>
                <div className="relative grid gap-3 md:grid-cols-3">
                  <div className="pointer-events-none absolute left-4 right-4 top-5 hidden h-px bg-[linear-gradient(90deg,rgba(34,211,238,0.24),rgba(129,140,248,0.2),rgba(34,211,238,0.08))] md:block" />
                  {focusSteps.map((step, index) => (
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="relative rounded-[1.35rem] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] px-4 py-4 backdrop-blur-md"
                    >
                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-[10px] font-medium uppercase tracking-[0.22em] text-white/48">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="space-y-1 pt-1">
                          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/32">
                            Stage
                          </span>
                          <p className="text-sm font-medium text-white/78">{step}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-white/8 pt-4">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-white/42">
                  Useful for
                </span>
                <div className="grid gap-3 md:grid-cols-3">
                  {targetUsers.map((user, index) => (
                    <motion.div
                      key={user}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-start gap-3 border-b border-white/8 pb-4 pr-2 last:border-b-0 md:block md:border-b-0 md:border-l md:pl-5 md:pb-0"
                    >
                      <span className="mt-2 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-300/80 shadow-[0_0_16px_rgba(34,211,238,0.24)] md:hidden" />
                      <div className="space-y-2">
                        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/36">
                          Audience 0{index + 1}
                        </span>
                        <p className="text-sm leading-6 text-white/74">{user}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
