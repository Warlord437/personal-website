export type JourneyMilestone = {
  id: string;
  phase: string;
  role: string;
  organization: string;
  period: string;
  builds: string;
  narrative: string;
  signals: readonly string[];
  accent: {
    solid: string;
    glow: string;
    border: string;
  };
};

export const journeyIntro = {
  eyebrow: "My Journey",
  title: "Why I can bridge product strategy, system design, and AI execution.",
  description:
    "The value is not the chronology by itself. It is the combination: consumer speed, enterprise workflow clarity, and AI-native system thinking in one product operator.",
  signals: [
    "Consumer product rigor",
    "Enterprise workflow design",
    "AI-native product systems",
  ],
  boardTitle: "What teams actually get from this background",
  summary: [
    "Consumer product work sharpened iteration speed, instrumentation, and user-behavior loops.",
    "Enterprise product work sharpened workflow design, KPI framing, and operational clarity.",
    "AI product work sharpened retrieval design, model behavior, and trust-building decisions.",
  ],
} as const;

export const journeyMilestones: readonly JourneyMilestone[] = [
  {
    id: "vit",
    phase: "Foundation",
    role: "B.Tech, Computer Science",
    organization: "Vellore Institute of Technology",
    period: "2018 - 2022",
    builds:
      "Built the technical fluency to work credibly across software systems, data workflows, and AI products.",
    narrative:
      "Built the technical base in software systems, machine learning, and data workflows that later shaped how I work with engineers and AI systems.",
    signals: ["Software systems", "ML foundations", "Technical fluency"],
    accent: {
      solid: "#22d3ee",
      glow: "rgba(34, 211, 238, 0.18)",
      border: "rgba(34, 211, 238, 0.24)",
    },
  },
  {
    id: "spinny",
    phase: "Consumer Product",
    role: "Product Manager",
    organization: "Spinny",
    period: "January 2022 - June 2023",
    builds:
      "Learned to move quickly by instrumenting behavior, shipping experiments, and iterating from product signals.",
    narrative:
      "Worked on B2C product flows, experimentation, and event-driven systems. This is where speed of iteration, instrumentation, and user behavior became part of my product instincts.",
    signals: ["B2C features", "Experimentation", "Event-driven systems"],
    accent: {
      solid: "#60a5fa",
      glow: "rgba(96, 165, 250, 0.18)",
      border: "rgba(96, 165, 250, 0.24)",
    },
  },
  {
    id: "asu-masters",
    phase: "Systems Lens",
    role: "Master of Global Management & Data Science",
    organization: "Arizona State University",
    period: "2023 - 2025",
    builds:
      "Added systems thinking, product strategy, and data science to the technical foundation.",
    narrative:
      "Expanded the product lens with data science, strategy, and systems thinking, which now shows up in how I frame AI products and technical tradeoffs.",
    signals: ["Product strategy", "Data science", "System modeling"],
    accent: {
      solid: "#818cf8",
      glow: "rgba(129, 140, 248, 0.18)",
      border: "rgba(129, 140, 248, 0.24)",
    },
  },
  {
    id: "protrade",
    phase: "Enterprise Product",
    role: "Product Manager",
    organization: "Protrade (Acer subsidiary)",
    period: "August 2024 - December 2024",
    builds:
      "Shifted from feature thinking toward enterprise workflow design, KPI framing, and operational clarity.",
    narrative:
      "Shifted into enterprise sustainability workflows, KPI frameworks, dashboards, and predictive analytics. It sharpened how I translate operational complexity into structured product surfaces.",
    signals: ["B2B systems", "Dashboard design", "Compliance workflows"],
    accent: {
      solid: "#8b5cf6",
      glow: "rgba(139, 92, 246, 0.18)",
      border: "rgba(139, 92, 246, 0.24)",
    },
  },
  {
    id: "asu-ai-pm",
    phase: "Applied AI",
    role: "AI Product Manager",
    organization: "Arizona State University",
    period: "July 2024 - May 2025",
    builds:
      "Moved into AI-native product work across user research, RAG design, experimentation, and zero-to-one execution.",
    narrative:
      "Drove a zero-to-one LLM negotiation platform through user interviews, PRDs, roadmap thinking, RAG system design, and experimentation. This is where the portfolio’s AI product stories were formed.",
    signals: ["Zero-to-one build", "RAG workflows", "User research"],
    accent: {
      solid: "#2dd4bf",
      glow: "rgba(45, 212, 191, 0.18)",
      border: "rgba(45, 212, 191, 0.24)",
    },
  },
  {
    id: "mirin",
    phase: "Current Focus",
    role: "AI Product Manager",
    organization: "Mirin Consulting",
    period: "August 2025 - Present",
    builds:
      "Now applying the full stack in production B2B AI systems with RAG, agents, and content intelligence.",
    narrative:
      "Now building AI content intelligence systems with RAG, vector databases, and agentic workflows inside B2B SaaS environments.",
    signals: ["AI agents", "RAG systems", "B2B SaaS"],
    accent: {
      solid: "#f59e0b",
      glow: "rgba(245, 158, 11, 0.18)",
      border: "rgba(245, 158, 11, 0.24)",
    },
  },
] as const;
