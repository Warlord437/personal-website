export type SelectedWritingPost = {
  title: string;
  href: string;
  published: string;
  category: string;
  summary: string;
  signal: string;
  inside: readonly {
    label: string;
    text: string;
  }[];
  accent: {
    solid: string;
    glow: string;
    border: string;
  };
};

export const selectedWritingIntro = {
  eyebrow: "Selected Writing",
  title: "Writing that shows how I frame products, strategy, and failure patterns.",
  description:
    "These essays are here as evidence of judgment. They show how I break down category moves, product decisions, and why some systems compound while others collapse.",
  archiveHref: "https://tathagata437.substack.com/archive",
} as const;

export const selectedWritingPosts: readonly SelectedWritingPost[] = [
  {
    title: "How did a small YC startup beat Adobe at its own game forcing a $20B acquisition attempt?",
    href: "https://tathagata437.substack.com/p/how-did-a-small-yc-startup-beat-adobe",
    published: "Sep 15, 2025",
    category: "Product strategy",
    summary:
      "A breakdown of how collaborative workflows, distribution, and category framing let a startup pressure an incumbent at platform scale.",
    signal: "Shows how I analyze product advantage beyond features and into workflow leverage.",
    inside: [
      {
        label: "Workflow wedge",
        text: "Why collaboration changed the product from a design tool into a live operating surface for teams.",
      },
      {
        label: "Distribution",
        text: "How bottoms-up adoption created leverage that traditional incumbent motion struggled to match.",
      },
      {
        label: "Category move",
        text: "Why the real advantage was positioning around speed and collaboration, not feature parity alone.",
      },
    ],
    accent: {
      solid: "#22d3ee",
      glow: "rgba(34, 211, 238, 0.18)",
      border: "rgba(34, 211, 238, 0.24)",
    },
  },
  {
    title: "The Most Expensive Startup Meltdown in History: Quibi’s $1.7B Flameout",
    href: "https://tathagata437.substack.com/p/the-most-expensive-startup-meltdown",
    published: "Sep 22, 2025",
    category: "Failure analysis",
    summary:
      "A teardown of why funding, talent, and launch scale could not overcome weak behavioral assumptions and poor product-market fit.",
    signal: "Shows that I look for broken product logic, not just execution mistakes.",
    inside: [
      {
        label: "Behavior mismatch",
        text: "The product asked users to change habits without giving them a strong enough reason to stay.",
      },
      {
        label: "Market timing",
        text: "Launch scale and celebrity did not fix the mismatch between format, context, and real usage behavior.",
      },
      {
        label: "PM lesson",
        text: "Capital amplifies a good product loop, but it cannot rescue weak product logic.",
      },
    ],
    accent: {
      solid: "#8b5cf6",
      glow: "rgba(139, 92, 246, 0.18)",
      border: "rgba(139, 92, 246, 0.24)",
    },
  },
  {
    title: "A $4Billion Darling to Digital Silence",
    href: "https://tathagata437.substack.com/p/a-4billion-darling-to-digital-silence",
    published: "Sep 29, 2025",
    category: "Retention and growth",
    summary:
      "A product teardown on how hype-driven adoption fades when retention loops, repeat value, and defensibility do not hold.",
    signal: "Shows how I think about durable user value instead of headline momentum.",
    inside: [
      {
        label: "Hype decay",
        text: "Why attention spikes can create the illusion of product strength before repeat behavior exists.",
      },
      {
        label: "Retention loop",
        text: "The breakdown focuses on whether users had a reason to come back without social pressure or novelty.",
      },
      {
        label: "Durability",
        text: "It frames growth as the result of repeat value, not brand heat or launch momentum.",
      },
    ],
    accent: {
      solid: "#2dd4bf",
      glow: "rgba(45, 212, 191, 0.18)",
      border: "rgba(45, 212, 191, 0.24)",
    },
  },
] as const;
