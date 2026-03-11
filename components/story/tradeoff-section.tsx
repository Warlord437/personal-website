"use client";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { TradeoffStack } from "@/components/visuals/tradeoff-stack";
import type { RepoAssistantTradeoff } from "@/lib/story/repo-assistant-ai";

import { StoryScene } from "./story-scene";

type TradeoffSectionProps = {
  title: string;
  body: readonly string[];
  cards: readonly RepoAssistantTradeoff[];
  accentColor: string;
};

export function TradeoffSection({
  title,
  body,
  cards,
  accentColor,
}: TradeoffSectionProps) {
  return (
    <StoryScene
      label="Tradeoffs"
      title={title}
      accentColor={accentColor}
      description={
        <>
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </>
      }
      renderVisual={(progress) => <TradeoffStack progress={progress} cards={cards} />}
    >
      <MotionReveal delay={0.08} amount={0.14}>
        <p className="max-w-xl text-sm text-white/58">
          These choices kept the product explainable, cost-aware, and aligned with how
          developers actually validate technical answers.
        </p>
      </MotionReveal>
    </StoryScene>
  );
}
