export type FeaturedProjectId =
  | "repo-assistant-ai"
  | "case-agent"
  | "context-based-file-search"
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
    layout: "feature",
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
    id: "context-based-file-search",
    title: "Context-Based File Search",
    status: "Open-source search engine",
    problem: "Keyword search finds files, but it usually misses the context window that makes a result useful.",
    summary:
      "A hybrid retrieval engine that combines lexical search, vectors, OCR, and analytics to surface the right file with the right passage.",
    insight:
      "I designed around context windows instead of isolated hits so retrieval quality matched how people actually inspect documents.",
    tags: ["Hybrid retrieval", "OCR indexing", "GraphQL analytics"],
    actions: [
      {
        label: "View GitHub",
        href: "https://github.com/Warlord437/Context-Based-File-Search",
        external: true,
        priority: "primary",
      },
    ],
    accent: {
      solid: "#8b5cf6",
      glow: "rgba(139, 92, 246, 0.18)",
      border: "rgba(139, 92, 246, 0.3)",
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
    layout: "wide",
  },
] as const;
