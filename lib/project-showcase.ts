export type FeaturedProjectId =
  | "citefind"
  | "frontier-outpost"
  | "repo-assistant-ai"
  | "case-agent"
  | "t-bird-ai";

export type FeaturedProjectAction = {
  label: string;
  href: string;
  external?: boolean;
  priority?: "primary" | "secondary";
};

export type FeaturedProject = {
  id: FeaturedProjectId;
  title: string;
  status: string;
  problem: string;
  summary: string;
  insight: string;
  tags: string[];
  actions: readonly FeaturedProjectAction[];
  accent: {
    solid: string;
    glow: string;
    border: string;
  };
  layout: "feature" | "stack" | "wide";
};

export const featuredProjects: readonly FeaturedProject[] = [
  {
    id: "citefind",
    title: "Citefind",
    status: "Open source on PyPI",
    problem: "AI answers about your own papers and files are hard to trust when you cannot see where they came from.",
    summary:
      "A private research memory that searches your own files and Zotero library and gives any AI model answers with the exact quote and page number. It runs on your own machine.",
    insight:
      "Every answer points back to a quote and a page, so checking it takes seconds instead of rereading the whole paper.",
    tags: ["Cited answers", "Zotero", "MCP server"],
    actions: [
      {
        label: "View on PyPI",
        href: "https://pypi.org/project/citefind/",
        external: true,
        priority: "primary",
      },
      {
        label: "View GitHub",
        href: "https://github.com/Warlord437/Context-Based-File-Search",
        external: true,
        priority: "secondary",
      },
    ],
    accent: {
      solid: "#8b5cf6",
      glow: "rgba(139, 92, 246, 0.2)",
      border: "rgba(139, 92, 246, 0.32)",
    },
    layout: "feature",
  },
  {
    id: "frontier-outpost",
    title: "Frontier Outpost",
    status: "Live game",
    problem: "AI agents are usually tested alone or against other agents, not side by side with people as equals.",
    summary:
      "A free browser strategy game for four kings where some players are people and some are AI agents, and nobody is told which. Agents join through MCP and every match is saved as data.",
    insight:
      "People and agents follow the same rules and take the same seats, so their behavior can be compared fairly.",
    tags: ["People and agents", "MCP", "Match data"],
    actions: [
      {
        label: "Play the game",
        href: "https://warlord437.github.io/Castle_Rush/",
        external: true,
        priority: "primary",
      },
      {
        label: "View GitHub",
        href: "https://github.com/Warlord437/Castle_Rush",
        external: true,
        priority: "secondary",
      },
    ],
    accent: {
      solid: "#f472b6",
      glow: "rgba(244, 114, 182, 0.18)",
      border: "rgba(244, 114, 182, 0.28)",
    },
    layout: "stack",
  },
  {
    id: "repo-assistant-ai",
    title: "Repo Assistant AI",
    status: "Featured case study",
    problem: "New repositories hide architecture behind folders, dependencies, and stale documentation.",
    summary:
      "A repo intelligence assistant that maps structure, retrieves grounded context, and answers with file and line citations.",
    insight:
      "I prioritized deterministic retrieval and traceability so developers could inspect the answer path instead of trusting a black-box response.",
    tags: ["Vectorless RAG", "Repo graph", "Citations"],
    actions: [
      {
        label: "View GitHub",
        href: "https://github.com/Warlord437/Repo-Assistant-AI",
        external: true,
        priority: "primary",
      },
      {
        label: "Open case study",
        href: "#featured-case-study",
        priority: "secondary",
      },
    ],
    accent: {
      solid: "#22d3ee",
      glow: "rgba(34, 211, 238, 0.2)",
      border: "rgba(34, 211, 238, 0.32)",
    },
    layout: "stack",
  },
  {
    id: "case-agent",
    title: "Case Agent",
    status: "Open-source product system",
    problem: "Document-heavy casework loses signal when evidence, notes, and analysis live in separate places.",
    summary:
      "A structured analysis workspace that ingests files, extracts evidence, and runs lens-based reasoning in a two-pass pipeline.",
    insight:
      "The leverage came from turning raw intake into repeatable analytical structure instead of another one-shot AI summary.",
    tags: ["Two-pass AI", "Analytical lenses", "Multi-format intake"],
    actions: [
      {
        label: "View GitHub",
        href: "https://github.com/Warlord437/case-agent",
        external: true,
        priority: "primary",
      },
    ],
    accent: {
      solid: "#60a5fa",
      glow: "rgba(96, 165, 250, 0.18)",
      border: "rgba(96, 165, 250, 0.28)",
    },
    layout: "stack",
  },
  {
    id: "t-bird-ai",
    title: "T-Bird.ai",
    status: "Product guide",
    problem: "Negotiation practice needs feedback on decision quality, not just a transcript of the conversation.",
    summary:
      "A role-play negotiation product that tracks conversation state, surfaces fact history, and closes the loop with personalized evaluation.",
    insight:
      "The key PM decision was to treat coaching as a live decision system so users could learn from state changes and evaluation, not surface fluency alone.",
    tags: ["Role-play simulation", "Fact history", "Evaluation feedback"],
    actions: [
      {
        label: "View guide",
        href: "/documents/t-bird-ai-guide.pdf",
        external: true,
        priority: "primary",
      },
    ],
    accent: {
      solid: "#2dd4bf",
      glow: "rgba(45, 212, 191, 0.18)",
      border: "rgba(45, 212, 191, 0.28)",
    },
    layout: "stack",
  },
] as const;
