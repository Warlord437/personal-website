"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue } from "framer-motion";

import { ArchitectureReveal } from "@/components/visuals/architecture-reveal";
import type { RepoAssistantLens } from "@/lib/story/repo-assistant-ai";
import { repoAssistantAiStory } from "@/lib/story/repo-assistant-ai";

type RepoCaseStudyPanelProps = {
  activeLens: RepoAssistantLens;
};

export function RepoCaseStudyPanel({ activeLens }: RepoCaseStudyPanelProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const progress = useMotionValue(0);

  useEffect(() => {
    if (!inView) {
      return;
    }

    const controls = animate(progress, 1, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
    });

    return () => controls.stop();
  }, [inView, progress]);

  return (
    <div ref={ref} className="h-full">
      <ArchitectureReveal
        progress={progress}
        steps={repoAssistantAiStory.solution.steps}
        citation={repoAssistantAiStory.solution.citation}
        activeLens={activeLens}
      />
    </div>
  );
}
