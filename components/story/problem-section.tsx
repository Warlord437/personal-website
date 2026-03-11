"use client";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { CodebaseChaosVisual } from "@/components/visuals/codebase-chaos-visual";

import { StoryScene } from "./story-scene";

type ProblemSectionProps = {
  title: string;
  body: readonly string[];
  accentColor: string;
};

export function ProblemSection({
  title,
  body,
  accentColor,
}: ProblemSectionProps) {
  return (
    <StoryScene
      label="Problem"
      title={title}
      accentColor={accentColor}
      description={
        <>
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </>
      }
      renderVisual={(progress) => <CodebaseChaosVisual progress={progress} />}
    >
      <MotionReveal delay={0.08} amount={0.14}>
        <div className="max-w-xl rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-md">
          <p className="text-sm text-white/62">
            The product starts with the friction: unfamiliar repositories create a
            knowledge gap before useful work can even begin.
          </p>
        </div>
      </MotionReveal>
    </StoryScene>
  );
}
