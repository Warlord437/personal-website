import { ImpactSection } from "@/components/story/impact-section";
import { ProblemSection } from "@/components/story/problem-section";
import { ReflectionSection } from "@/components/story/reflection-section";
import { SolutionSection } from "@/components/story/solution-section";
import { StoryChapter } from "@/components/story/story-chapter";
import { TradeoffSection } from "@/components/story/tradeoff-section";
import { repoAssistantAiStory } from "@/lib/story/repo-assistant-ai";

export function RepoAssistantAiChapter() {
  return (
    <StoryChapter
      id={repoAssistantAiStory.id}
      title={repoAssistantAiStory.title}
      subtitle={repoAssistantAiStory.subtitle}
      accentColor={repoAssistantAiStory.accentColor}
    >
      <ProblemSection
        title={repoAssistantAiStory.problem.title}
        body={repoAssistantAiStory.problem.body}
        accentColor={repoAssistantAiStory.accentColor}
      />
      <SolutionSection
        title={repoAssistantAiStory.solution.title}
        body={repoAssistantAiStory.solution.body}
        steps={repoAssistantAiStory.solution.steps}
        citation={repoAssistantAiStory.solution.citation}
        accentColor={repoAssistantAiStory.accentColor}
      />
      <TradeoffSection
        title={repoAssistantAiStory.tradeoffs.title}
        body={repoAssistantAiStory.tradeoffs.body}
        cards={repoAssistantAiStory.tradeoffs.cards}
        accentColor={repoAssistantAiStory.accentColor}
      />
      <ImpactSection
        title={repoAssistantAiStory.impact.title}
        body={repoAssistantAiStory.impact.body}
        targetUsers={repoAssistantAiStory.impact.targetUsers}
        valueProposition={repoAssistantAiStory.impact.valueProposition}
        accentColor={repoAssistantAiStory.accentColor}
      />
      <ReflectionSection
        title={repoAssistantAiStory.reflection.title}
        body={repoAssistantAiStory.reflection.body}
        bullets={repoAssistantAiStory.reflection.bullets}
        accentColor={repoAssistantAiStory.accentColor}
      />
    </StoryChapter>
  );
}
