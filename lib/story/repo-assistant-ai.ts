export type RepoAssistantTradeoff = {
  title: string;
  reasons: string[];
};

export type RepoAssistantOverviewItem = {
  label: string;
  value: string;
  detail: string;
};

export type RepoAssistantLensId = "problem" | "system" | "trust" | "outcome";

export type RepoAssistantLens = {
  id: RepoAssistantLensId;
  label: string;
  title: string;
  body: string;
  bullets: readonly string[];
  focusSteps: readonly number[];
  prompt: string;
  visualCaption: string;
};

export const repoAssistantAiStory = {
  id: "repo-assistant-ai",
  title: "Repo Assistant AI",
  subtitle:
    "A grounded repository assistant for exploring unfamiliar repositories through retrieval, structure, and citations.",
  accentColor: "#22d3ee",
  previewSummary:
    "A grounded repository assistant for understanding unfamiliar codebases with traceable answers.",
  overview: [
    {
      label: "Workflow friction",
      value: "Onboarding into large codebases is slow.",
      detail: "Architecture gets buried across folders, dependencies, and stale docs.",
    },
    {
      label: "Product move",
      value: "Structure before synthesis.",
      detail: "Index, graph, retrieve, and only then let the model reason.",
    },
    {
      label: "PM decision",
      value: "Trust over novelty.",
      detail: "Deterministic retrieval and citations keep the system inspectable.",
    },
  ] satisfies RepoAssistantOverviewItem[],
  problem: {
    title: "Understanding Large Codebases is Slow",
    body: [
      "Developers often struggle to explore unfamiliar repositories. Files are scattered across folders, dependencies are unclear, and documentation rarely reflects the true architecture.",
      "This creates friction during onboarding and slows down development.",
    ],
  },
  lenses: [
    {
      id: "problem",
      label: "Problem",
      title: "The first user need is orientation, not generation.",
      body:
        "When someone enters a repository they do not know, they first need structure: entry points, relationships, and where important logic actually lives.",
      bullets: [
        "Files are scattered across folders",
        "Dependencies are hard to trace",
        "Documentation rarely matches the live architecture",
      ],
      focusSteps: [0, 1, 2],
      prompt: "Help me understand this repository before I start changing code.",
      visualCaption:
        "The system starts by turning a raw repository into something structured enough to inspect.",
    },
    {
      id: "system",
      label: "System",
      title: "The product builds repo awareness before it answers.",
      body:
        "Repo Assistant AI does not jump straight to the model. It indexes files, models relationships, retrieves relevant context, and only then synthesizes a response.",
      bullets: [
        "Repository ingestion creates the source base",
        "The code graph adds structure between files",
        "Retrieval narrows context before LLM reasoning",
      ],
      focusSteps: [0, 1, 2, 3, 4, 5],
      prompt: "Trace how a question moves from raw repository to grounded answer.",
      visualCaption:
        "Each layer exists to reduce ambiguity before the answer reaches the user.",
    },
    {
      id: "trust",
      label: "Trust",
      title: "The trust layer is the product, not an add-on.",
      body:
        "The answer only matters if the user can inspect how it was formed. That is why retrieval is deterministic and the response ends with citations.",
      bullets: [
        "Vectorless retrieval improves explainability",
        "Citations make outputs reviewable",
        "Grounded answers reduce black-box behavior",
      ],
      focusSteps: [3, 4, 5],
      prompt: "Show me the specific files and lines behind this answer.",
      visualCaption:
        "The final response is designed for reviewability, not just fluency.",
    },
    {
      id: "outcome",
      label: "Outcome",
      title: "The user leaves with clearer architecture, not blind automation.",
      body:
        "This is a navigation tool for developers, legacy-system explorers, and PMs who need architectural understanding before they can act.",
      bullets: [
        "Faster codebase exploration",
        "Grounded answers with source context",
        "Structured repository understanding",
      ],
      focusSteps: [2, 3, 5],
      prompt: "What does the user gain once the repository becomes understandable?",
      visualCaption:
        "The system augments understanding so teams can onboard, debug, and plan faster.",
    },
  ] satisfies RepoAssistantLens[],
  solution: {
    title: "From raw repositories to grounded answers",
    body: [
      "Repo Assistant AI turns a repository into a structured system before it generates an answer. Instead of skipping straight to synthesis, it indexes the codebase, models the graph, retrieves relevant context, and cites what informed the response.",
      "The product flow is designed to make reasoning inspectable, not opaque.",
    ],
    steps: [
      "Repository",
      "Indexer",
      "Code Graph",
      "Retrieval Engine",
      "LLM Reasoning",
      "Answer with Citations",
    ],
    citation: {
      label: "Illustrative citation output",
      fileName: "repository-index.ts",
      lineReference: "Example lines 12-28",
      explanation:
        "Repository structure is indexed before retrieval so the assistant can answer with concrete source context instead of behaving like a black box.",
    },
  },
  tradeoffs: {
    title: "Product decisions that kept the system practical",
    body: [
      "The system choices favored trust and clarity over unnecessary complexity. The goal was not novelty for its own sake, but a product developers could inspect, understand, and rely on.",
    ],
    cards: [
      {
        title: "Vectorless Retrieval",
        reasons: [
          "Lower infrastructure cost",
          "Better explainability",
          "Deterministic search",
        ],
      },
      {
        title: "Grounded Answers",
        reasons: [
          "Developers need traceable outputs",
          "Citations improve trust",
        ],
      },
      {
        title: "System Awareness",
        reasons: [
          "Understanding repo structure improves reasoning quality",
        ],
      },
    ] satisfies RepoAssistantTradeoff[],
  },
  impact: {
    title: "Value for teams navigating unknown code",
    body: [
      "The product is aimed at people who need fast architectural understanding before they can ship, debug, or plan.",
    ],
    targetUsers: [
      "developers onboarding into new repositories",
      "engineers exploring legacy systems",
      "product managers understanding architecture",
    ],
    valueProposition: [
      "faster codebase exploration",
      "grounded AI answers",
      "structured repository understanding",
    ],
  },
  reflection: {
    title: "What This Project Shows About My Product Thinking",
    body: [
      "The project reflects a product mindset focused on trust, system design, and workflow leverage.",
    ],
    bullets: [
      "I focus on high-friction knowledge workflows",
      "I design systems that balance accuracy, cost, and explainability",
      "I prefer transparent AI systems over black-box outputs",
      "I build products that augment developer understanding rather than replace it",
    ],
  },
} as const;
