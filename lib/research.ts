export type ResearchWork = {
  kind: string;
  title: string;
  status: string;
  summary: string;
  accent: {
    solid: string;
    glow: string;
    border: string;
  };
};

export const researchIntro = {
  eyebrow: "Research",
  title: "How people and AI agents share the work.",
  description:
    "AI agents now write code, review it and sometimes approve each other. I study how teams can catch failures and keep responsibility clear as more of that work moves to agents.",
} as const;

export const researchWork: readonly ResearchWork[] = [
  {
    kind: "Conference paper",
    title: "Self-Merged by Design? Review Independence for AI Coding-Agent Pull Requests",
    status: "Submitted to ICDMAI 2027",
    summary:
      "Using public data on pull requests opened by AI coding agents, this paper looks at how often an agent's change gets an independent review before it is merged.",
    accent: {
      solid: "#22d3ee",
      glow: "rgba(34, 211, 238, 0.18)",
      border: "rgba(34, 211, 238, 0.24)",
    },
  },
  {
    kind: "Longer study",
    title: "AI agent and human pull requests compared",
    status: "In progress with co-authors",
    summary:
      "A fuller study that compares pull requests from AI agents and from people, and adds a code level look at projects built before and after AI coding tools.",
    accent: {
      solid: "#818cf8",
      glow: "rgba(129, 140, 248, 0.18)",
      border: "rgba(129, 140, 248, 0.24)",
    },
  },
] as const;

export const researchQuestions = [
  "How do teams review work when the author is an AI agent?",
  "How do errors move through a chain of agents, and where can people catch them?",
  "How do people act differently when they know, or do not know, that another player is an AI?",
] as const;
