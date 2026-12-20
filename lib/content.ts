export type DiffLine = { kind: "same" | "removed" | "added"; text: string };

export const profileDiff: readonly DiffLine[] = [
  { kind: "same", text: "Tathagata Saha" },
  { kind: "removed", text: "AI Product Manager at Mirin Consulting" },
  { kind: "added", text: "Independent researcher since July 2026" },
  { kind: "added", text: "Studying AI coding agents and code review" },
  { kind: "added", text: "Applying to PhD programs for Fall 2027" },
  { kind: "same", text: "Engineer first, then product" },
];

export const timeline = [
  {
    period: "2026 to now",
    role: "Independent researcher",
    detail: "Research on AI coding agents, and open tools like Citefind and Frontier Outpost",
  },
  {
    period: "2025 to 2026",
    role: "AI Product Consultant, Mirin Consulting",
    detail: "Agent workflows and automations for B2B clients",
  },
  {
    period: "2024 to 2025",
    role: "Product Lead, T-Bird.ai",
    detail: "First version of an AI negotiation simulator at ASU Thunderbird",
  },
  {
    period: "2024",
    role: "Technical Consultant, Global Challenge Lab",
    detail: "Sustainability and compliance data with Protrade, an Acer subsidiary, in Taipei",
  },
  {
    period: "2023 to 2025",
    role: "Master of Global Management and Data Science",
    detail: "ASU Thunderbird, where I also cofounded the AI Club",
  },
  {
    period: "2022 to 2023",
    role: "Software Engineer, Spinny",
    detail: "Scaling backend services and rebuilding pages for campaign traffic",
  },
  {
    period: "2018 to 2022",
    role: "B.Tech in Computer Science",
    detail: "Vellore Institute of Technology",
  },
] as const;

export const researchWork = [
  {
    tags: ["Conference paper", "Submitted to ICDMAI 2027"],
    title: "Self-Merged by Design? Review Independence for AI Coding-Agent Pull Requests",
    summary:
      "Using public data on pull requests opened by AI coding agents, this paper looks at how often an agent's change gets an independent review before it is merged.",
    wide: true,
  },
  {
    tags: ["In progress with co-authors"],
    title: "AI agent and human pull requests compared",
    summary:
      "A fuller study that compares pull requests from AI agents and from people, with a code level look at projects built before and after AI coding tools.",
    wide: false,
  },
] as const;

export const researchQuestions = [
  "How do teams review work when the author is an AI agent?",
  "How do errors move through a chain of agents, and where can people catch them?",
  "How do people act differently when they know, or do not know, that another player is an AI?",
] as const;

export const projects = [
  {
    name: "Citefind",
    kind: "Open source on PyPI",
    summary:
      "A private research memory. It searches your own files and Zotero library and gives any AI model answers with the exact quote and page number, all on your own machine.",
    links: [
      { label: "View on PyPI", href: "https://pypi.org/project/citefind/" },
      { label: "Code", href: "https://github.com/Warlord437/Context-Based-File-Search" },
    ],
  },
  {
    name: "Frontier Outpost",
    kind: "Live browser game",
    summary:
      "A strategy game for four kings where some players are people and some are AI agents, and nobody is told which. Agents join through MCP and every match is saved as data.",
    links: [
      { label: "Play the game", href: "https://warlord437.github.io/Castle_Rush/" },
      { label: "Code", href: "https://github.com/Warlord437/Castle_Rush" },
    ],
  },
  {
    name: "Repo Assistant AI",
    kind: "Developer tool",
    summary:
      "An assistant for unfamiliar codebases. It maps how a repository fits together and answers questions with the file and line each answer came from.",
    links: [{ label: "Code", href: "https://github.com/Warlord437/Repo-Assistant-AI" }],
  },
  {
    name: "Case Agent",
    kind: "Open source",
    summary:
      "A workspace for document heavy casework. It reads your files, pulls out the evidence and runs a structured analysis in two passes.",
    links: [{ label: "Code", href: "https://github.com/Warlord437/case-agent" }],
  },
  {
    name: "T-Bird.ai",
    kind: "AI negotiation practice",
    summary:
      "A role play simulator that lets students practice business negotiation, built at ASU Thunderbird and now used in teaching.",
    links: [{ label: "Read the guide", href: "/documents/t-bird-ai-guide.pdf" }],
  },
] as const;

export const writing = [
  {
    date: "Sep 2025",
    title: "How a small YC startup beat Adobe at its own game",
    href: "https://tathagata437.substack.com/p/how-did-a-small-yc-startup-beat-adobe",
  },
  {
    date: "Sep 2025",
    title: "The most expensive startup meltdown in history",
    href: "https://tathagata437.substack.com/p/the-most-expensive-startup-meltdown",
  },
  {
    date: "Sep 2025",
    title: "A $4 billion darling to digital silence",
    href: "https://tathagata437.substack.com/p/a-4billion-darling-to-digital-silence",
  },
] as const;
