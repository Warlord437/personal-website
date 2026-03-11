"use client";

import { MotionReveal } from "@/components/ui/motion-reveal";
import { ReflectionPrinciples } from "@/components/visuals/reflection-principles";

import { StoryScene } from "./story-scene";

type ReflectionSectionProps = {
  title: string;
  body: readonly string[];
  bullets: readonly string[];
  accentColor: string;
};

export function ReflectionSection({
  title,
  body,
  bullets,
  accentColor,
}: ReflectionSectionProps) {
  return (
    <StoryScene
      label="Reflection"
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
        <ReflectionPrinciples progress={progress} bullets={bullets} />
      )}
    >
      <MotionReveal delay={0.08} amount={0.14}>
        <ul className="max-w-xl space-y-3">
          {bullets.map((bullet) => (
            <li
              key={bullet}
              className="rounded-[1.35rem] border border-white/8 bg-white/[0.03] px-5 py-4 text-sm leading-6 text-white/68 backdrop-blur-md"
            >
              {bullet}
            </li>
          ))}
        </ul>
      </MotionReveal>
    </StoryScene>
  );
}
