export const siteConfig = {
  name: "Tathagata Saha",
  title: "AI Product Manager | Technical PM | Product Operator",
  statement:
    "I turn high-friction workflows into AI product systems teams can trust, ship, and scale.",
  description:
    "Scrollytelling portfolio foundation for Tathagata Saha, an AI Product Manager and Technical PM focused on AI systems, RAG workflows, agentic products, and retrieval-based tools.",
  keywordPills: [
    "RAG",
    "AI Agents",
    "Retrieval",
    "Product Strategy",
    "System Design",
    "Experimentation",
  ],
  heroSignals: [
    {
      eyebrow: "Best with",
      title: "Workflow-heavy AI products",
      description:
        "Especially retrieval systems, developer tools, enterprise workflow products, and applied AI platforms.",
    },
    {
      eyebrow: "Operating range",
      title: "Consumer speed to AI-native systems",
      description:
        "I work across user flow, system design, experimentation, and AI behavior instead of treating them as separate tracks.",
    },
    {
      eyebrow: "What teams get",
      title: "Clearer product logic and stronger trust loops",
      description:
        "The leverage is not just shipping features. It is structuring ambiguity into a product system people can actually use and inspect.",
    },
  ],
  reviewPath: [
    {
      eyebrow: "Context",
      title: "My journey",
      description:
        "See how software, data, and product roles shaped the way I work with AI systems.",
      href: "#my-journey",
    },
    {
      eyebrow: "Systems",
      title: "Featured projects",
      description:
        "Scan the product set quickly and compare the workflow problems, system logic, and PM moves.",
      href: "#featured-projects",
    },
    {
      eyebrow: "Proof",
      title: "Repo Assistant deep dive",
      description:
        "Open the most complete walkthrough for product framing, architecture, and trust design.",
      href: "#featured-case-study",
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
    eyebrow: "PM Operating Model",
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
      slug: "context-based-file-search",
      title: "Context-Based File Search",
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
    resume: "/documents/tathagata-saha-resume.pdf",
    github: "https://github.com/Warlord437",
    linkedin: "https://www.linkedin.com/in/tathagata--saha/",
    email: "mailto:tathagatasaha173@gmail.com",
  },
  footerLine: "Let’s build AI products users can trust.",
  footerNote:
    "If you are hiring for AI Product Manager, Technical PM, or workflow-heavy applied AI roles, email is the fastest path.",
} as const;
