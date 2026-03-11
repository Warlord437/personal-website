"use client";

import type { FeaturedProject } from "@/lib/project-showcase";

import { CaseAgentVisual } from "@/components/visuals/showcase/case-agent-visual";
import { ContextSearchVisual } from "@/components/visuals/showcase/context-search-visual";
import { RepoAssistantVisual } from "@/components/visuals/showcase/repo-assistant-visual";
import { TBirdVisual } from "@/components/visuals/showcase/t-bird-visual";

type ProjectVisualSceneProps = {
  project: FeaturedProject;
  active: boolean;
};

export function ProjectVisualScene({
  project,
  active,
}: ProjectVisualSceneProps) {
  switch (project.id) {
    case "repo-assistant-ai":
      return <RepoAssistantVisual active={active} />;
    case "case-agent":
      return <CaseAgentVisual active={active} />;
    case "context-based-file-search":
      return <ContextSearchVisual active={active} />;
    case "t-bird-ai":
      return <TBirdVisual active={active} />;
    default:
      return null;
  }
}
