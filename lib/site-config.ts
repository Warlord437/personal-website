export const siteConfig = {
  name: "Tathagata Saha",
  title: "AI researcher and product builder",
  statement:
    "I study how AI agents and people work together on real software, and I build open tools that make that work easier to check.",
  description:
    "Tathagata Saha is an independent researcher and builder. He studies how AI coding agents and the people who review them share the work, and builds open tools like Citefind and Frontier Outpost.",
  keywordPills: [
    "AI Agents",
    "Code Review",
    "Human and AI",
    "Retrieval",
    "Product Building",
    "Open Source",
  ],
  heroSignals: [
    {
      eyebrow: "Now",
      title: "Independent researcher",
      description:
        "Since July 2026 I have been studying how AI agents fit into real teams, and I am applying to PhD programs for Fall 2027.",
    },
    {
      eyebrow: "Before",
      title: "Engineer, then product",
      description:
        "I started as a software engineer and moved into AI product work across India, the US and Taiwan.",
    },
    {
      eyebrow: "Open to",
      title: "Research and applied AI roles",
      description:
        "I am happy to talk about research collaborations and product roles where AI agents do real work.",
    },
  ],
  reviewPath: [
    {
      eyebrow: "About",
      title: "About me",
      description: "Where I started and how I got from software to AI research.",
      href: "#my-journey",
    },
    {
      eyebrow: "Research",
      title: "What I study",
      description: "My paper on AI coding agents and the questions I am working on.",
      href: "#research",
    },
    {
      eyebrow: "Build",
      title: "Projects",
      description: "Open tools and products I have built, with links you can try.",
      href: "#featured-projects",
    },
  ],
  buildProcess: [
    {
      step: "01",
      title: "Identify friction",
      description: "Find the workflow that feels heavier than it should.",
      focus: "Look for trust gaps, broken handoffs, and manual decision overhead.",
      unlocks: "A sharp problem frame worth solving.",
    },
    {
      step: "02",
      title: "Map workflow",
      description: "Model how people, context, and decisions move through the system.",
      focus: "Trace users, retrieval paths, dependencies, and failure points before features.",
      unlocks: "A workflow model the product can actually support.",
    },
    {
      step: "03",
      title: "Design system",
      description: "Turn product strategy into a system with clear boundaries and trust.",
      focus: "Align UX, model behavior, retrieval logic, and explainability as one product surface.",
      unlocks: "A system architecture people can trust.",
    },
    {
      step: "04",
      title: "Build and iterate",
      description: "Ship the loop, learn from behavior, and tighten the product quickly.",
      focus: "Instrument the workflow, watch real usage, and refine through focused iteration.",
      unlocks: "A learning loop that compounds with usage.",
    },
  ],
  buildFramework: {
    eyebrow: "How I work",
    title: "Messy workflow in. Trusted product system out.",
    description:
      "I focus on workflows where context breaks first, trust matters, and product value depends on system clarity rather than feature volume.",
    signals: [
      "User friction before features",
      "System boundaries before prompt tricks",
      "Trust loops before automation theater",
    ],
    flow: [
      {
        label: "Signal",
        text: "User pain, unclear context, messy architecture",
      },
      {
        label: "Model",
        text: "Workflow map, system boundary, retrieval logic",
      },
      {
        label: "Ship",
        text: "Reliable product loop with feedback and iteration",
      },
    ],
    outputs: [
      {
        label: "Problem frame",
        text: "What is actually broken and why it matters.",
      },
      {
        label: "System spec",
        text: "How product logic, AI behavior, and UX fit together.",
      },
      {
        label: "Learning loop",
        text: "What ships first and how it gets better fast.",
      },
    ],
  },
  projectPreviews: [
    {
      slug: "repo-assistant-ai",
      title: "Repo Assistant AI",
      summary:
        "A grounded repository assistant for understanding unfamiliar codebases with traceable answers.",
      href: "#repo-assistant-ai",
      status: "Live chapter",
    },
    {
      slug: "case-agent",
      title: "Case Agent",
      summary: "Detailed product story coming next.",
      href: undefined,
      status: "Coming next",
    },
    {
      slug: "citefind",
      title: "Citefind",
      summary: "Detailed product story coming next.",
      href: undefined,
      status: "Coming next",
    },
    {
      slug: "t-bird-ai",
      title: "T-Bird.ai",
      summary: "Detailed product story coming next.",
      href: undefined,
      status: "Coming next",
    },
  ],
  links: {
    projects: "#featured-projects",
    github: "https://github.com/Warlord437",
    linkedin: "https://www.linkedin.com/in/tathagata--saha/",
    email: "mailto:tathagatasaha173@gmail.com",
  },
  footerLine: "Let’s talk about AI agents, research or product work.",
  footerNote:
    "If you are researching how people and AI agents work together, or building applied AI products, email is the fastest way to reach me.",
} as const;
