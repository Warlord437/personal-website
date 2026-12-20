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
  eyebrow: "About me",
  title: "Engineer first, then product, now research.",
  description:
    "I grew up in Kolkata, studied computer science at VIT and started out writing backend code. Product and AI work came next, and that work led me to the question I now study full time.",
  signals: [
    "Software engineering",
    "AI products",
    "Research on AI agents",
  ],
  boardTitle: "What this background adds up to",
  summary: [
    "Engineering taught me how systems hold up when real users and real traffic arrive.",
    "Product and consulting work taught me how teams decide what to build and how they check it.",
    "Building with AI agents showed me where they fail, and that is what my research looks at.",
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
      "Built my base in software systems, machine learning and data.",
    narrative:
      "I studied computer science and helped revive the Institution of Engineers student chapter with friends, running participation for events and project shows.",
    signals: ["Software systems", "ML foundations", "Student chapter"],
    accent: {
      solid: "#22d3ee",
      glow: "rgba(34, 211, 238, 0.18)",
      border: "rgba(34, 211, 238, 0.24)",
    },
  },
  {
    id: "spinny",
    phase: "Engineering",
    role: "Software Engineer",
    organization: "Spinny",
    period: "2022 - 2023",
    builds:
      "Learned how a consumer product holds up under heavy traffic, working next to product managers every day.",
    narrative:
      "I worked on scaling backend services, including a move from a monolith to microservices, and rebuilt product pages for traffic spikes during big ad campaigns. I also worked on the ads funnel and how leads were sorted, which is where I started learning product.",
    signals: ["Backend services", "Microservices", "Lead funnel"],
    accent: {
      solid: "#60a5fa",
      glow: "rgba(96, 165, 250, 0.18)",
      border: "rgba(96, 165, 250, 0.24)",
    },
  },
  {
    id: "asu-masters",
    phase: "Global Lens",
    role: "Master of Global Management and Data Science",
    organization: "ASU Thunderbird School of Global Management",
    period: "2023 - 2025",
    builds:
      "Added business strategy and data science to my engineering base.",
    narrative:
      "I came to Thunderbird on a scholarship to learn how organizations work across countries and how products win in a market. I also cofounded the AI Club, ran AI workshops for students and staff, and helped organize two conferences and a hackathon.",
    signals: ["Data science", "Strategy", "AI Club"],
    accent: {
      solid: "#818cf8",
      glow: "rgba(129, 140, 248, 0.18)",
      border: "rgba(129, 140, 248, 0.24)",
    },
  },
  {
    id: "protrade",
    phase: "Enterprise",
    role: "Technical Consultant, Global Challenge Lab",
    organization: "Protrade (Acer subsidiary), Taipei",
    period: "August 2024 - December 2024",
    builds:
      "Learned how compliance data and sustainability goals become product requirements inside a large company.",
    narrative:
      "A Thunderbird capstone project on an ESG and sustainability platform. I worked across cultures on sustainable sourcing, handled compliance and regulatory data, and helped shape the net zero roadmap.",
    signals: ["Sustainability data", "Compliance", "Cross cultural teams"],
    accent: {
      solid: "#8b5cf6",
      glow: "rgba(139, 92, 246, 0.18)",
      border: "rgba(139, 92, 246, 0.24)",
    },
  },
  {
    id: "asu-ai-pm",
    phase: "Applied AI",
    role: "Product Lead, T-Bird.ai",
    organization: "ASU Thunderbird, Immersive VR Language Lab",
    period: "July 2024 - May 2025",
    builds:
      "Built my first AI product from zero and learned how hard it is to keep a model inside its rules.",
    narrative:
      "I had the opportunity to build the first version of an AI negotiation simulator for a Thunderbird negotiation class. I tested language models, interviewed businesspeople about how they negotiate, and worked on keeping the AI inside each role play. The final product built on what we learned.",
    signals: ["LLM testing", "User interviews", "Zero to one"],
    accent: {
      solid: "#2dd4bf",
      glow: "rgba(45, 212, 191, 0.18)",
      border: "rgba(45, 212, 191, 0.24)",
    },
  },
  {
    id: "mirin",
    phase: "Consulting",
    role: "AI Product Consultant",
    organization: "Mirin Consulting",
    period: "August 2025 - July 2026",
    builds:
      "Saw up close how a small error from one AI agent travels down a chain of agents.",
    narrative:
      "I worked on agent workflows and automations in n8n for B2B clients, and set evaluation checks around how accurate each client needed the output to be. Even with careful checks, errors still slipped through and moved along the chain.",
    signals: ["Agent workflows", "Evaluation", "B2B clients"],
    accent: {
      solid: "#f59e0b",
      glow: "rgba(245, 158, 11, 0.18)",
      border: "rgba(245, 158, 11, 0.24)",
    },
  },
  {
    id: "research",
    phase: "Current Focus",
    role: "Independent Researcher",
    organization: "Independent",
    period: "July 2026 - Present",
    builds:
      "Studying how AI coding agents and the people who review them share responsibility for changes to software.",
    narrative:
      "I study pull requests written by AI coding agents and how they get reviewed and merged. I also build open tools like Citefind and Frontier Outpost, and I am applying to PhD programs for Fall 2027.",
    signals: ["AI agents", "Code review", "Human and AI"],
    accent: {
      solid: "#f472b6",
      glow: "rgba(244, 114, 182, 0.18)",
      border: "rgba(244, 114, 182, 0.24)",
    },
  },
] as const;
