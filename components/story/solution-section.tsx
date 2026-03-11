"use client";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { ArchitectureReveal } from "@/components/visuals/architecture-reveal";

import { StoryScene } from "./story-scene";

type SolutionSectionProps = {
  title: string;
  body: readonly string[];
  steps: readonly string[];
  citation: {
    label: string;
    fileName: string;
    lineReference: string;
    explanation: string;
  };
  accentColor: string;
};

export function SolutionSection({
  title,
  body,
  steps,
  citation,
  accentColor,
}: SolutionSectionProps) {
  return (
    <StoryScene
      label="System Design"
      title={title}
      accentColor={accentColor}
      description={
        <>
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </>
      }
      renderVisual={(progress) => (
        <ArchitectureReveal progress={progress} steps={steps} citation={citation} />
      )}
    >
      <MotionReveal delay={0.08} amount={0.14} className="max-w-xl">
        <div className="grid gap-3 rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-md sm:grid-cols-2">
          <div className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
              Retrieval
            </span>
            <p className="text-sm text-white/62">
              Context is selected deliberately, not guessed.
            </p>
          </div>
          <div className="space-y-2">
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
              Reasoning
            </span>
            <p className="text-sm text-white/62">
              The answer stays connected to the repository evidence that shaped it.
            </p>
          </div>
        </div>
      </MotionReveal>
    </StoryScene>
  );
}
