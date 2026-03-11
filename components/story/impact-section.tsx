"use client";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { ImpactHighlights } from "@/components/visuals/impact-highlights";

import { StoryScene } from "./story-scene";

type ImpactSectionProps = {
  title: string;
  body: readonly string[];
  targetUsers: readonly string[];
  valueProposition: readonly string[];
  accentColor: string;
};

export function ImpactSection({
  title,
  body,
  targetUsers,
  valueProposition,
  accentColor,
}: ImpactSectionProps) {
  return (
    <StoryScene
      label="Impact"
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
        <ImpactHighlights
          progress={progress}
          targetUsers={targetUsers}
          valueProposition={valueProposition}
        />
      )}
    >
      <MotionReveal delay={0.08} amount={0.14} className="grid max-w-xl gap-4 sm:grid-cols-2">
        <div className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-md">
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
            Target users
          </span>
          <div className="mt-3 space-y-2">
            {targetUsers.map((item) => (
              <p key={item} className="text-sm text-white/64">
                {item}
              </p>
            ))}
          </div>
        </div>
        <div className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-md">
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-white/42">
            Value proposition
          </span>
          <div className="mt-3 space-y-2">
            {valueProposition.map((item) => (
              <p key={item} className="text-sm text-white/64">
                {item}
              </p>
            ))}
          </div>
        </div>
      </MotionReveal>
    </StoryScene>
  );
}
