import type { StaticImageData } from "next/image";

import acerTaipei from "@/assets/images/acer-taipei.jpg";
import aiClub2024 from "@/assets/images/ai-club-2024.jpg";
import caseApp from "@/assets/images/case-app.jpg";
import caseBanner from "@/assets/images/case-banner.svg";
import citefindBanner from "@/assets/images/citefind-banner.svg";
import citefindFolders from "@/assets/images/citefind-folders.jpg";
import citefindMap from "@/assets/images/citefind-map.jpg";
import citefindMemory from "@/assets/images/citefind-memory.jpg";
import citefindSearch from "@/assets/images/citefind-search.jpg";
import frontierHome from "@/assets/images/frontier-home.jpg";
import frontierMatch from "@/assets/images/frontier-match.jpg";
import frontierPhone from "@/assets/images/frontier-phone.jpg";
import repoApp from "@/assets/images/repo-app.jpg";
import repoBanner from "@/assets/images/repo-banner.svg";
import repoImpact from "@/assets/images/repo-impact.jpg";
import repoMap from "@/assets/images/repo-map.jpg";
import stage2025 from "@/assets/images/stage-2025.jpg";
import teardown4b from "@/assets/images/teardown-4b.jpg";
import teardownAirbnb from "@/assets/images/teardown-airbnb.jpg";
import teardownFigma from "@/assets/images/teardown-figma.jpg";
import teardownQuibi from "@/assets/images/teardown-quibi.jpg";

export type DiffLine = { kind: "same" | "removed" | "added"; text: string };

export const profileDiff: readonly DiffLine[] = [
  { kind: "same", text: "Tathagata Saha" },
  { kind: "removed", text: "AI Product Consultant at Mirin Consulting" },
  { kind: "added", text: "Independent researcher since July 2026" },
  { kind: "added", text: "Lead Research Intern, University of Calcutta" },
  { kind: "added", text: "Researching agentic AI and human AI interaction" },
  { kind: "added", text: "Open to research and industry roles" },
];

export type Photo = { src: StaticImageData; alt: string; caption: string };

export type GalleryImage = {
  src: StaticImageData;
  alt: string;
  caption: string;
  fit?: "cover" | "contain";
};

export type SiteLink = { label: string; href: string };

export type Chapter = {
  number: string;
  period: string;
  title: string;
  text: string;
  photos?: { wide: Photo; pair: readonly [Photo, Photo] };
  stat?: { value: string; label: string };
  link?: SiteLink;
};

export const chapters: readonly Chapter[] = [
  {
    number: "01",
    period: "2022 to 2023",
    title: "Writing code",
    text: "Right after VIT I joined Spinny as a software engineer and spent about eighteen months there. My team moved a monolith to microservices, including a move to AWS, and rebuilt product pages to hold up under traffic spikes from IPL ad campaigns. I also worked on the ads funnel that brought in leads and sorted them. Working next to product managers every day is where I started learning product.",
  },
  {
    number: "02",
    period: "2023 to 2025",
    title: "Learning how organizations work",
    text: "I came to ASU Thunderbird on a scholarship for a master's in global management and data science. As Director of Technology for the AI Club I helped run our AI conferences and taught AI workshops for students, faculty and staff. At our 2025 conference I spoke on stage and ran a hands on workshop on no code prompt engineering. Through the Global Challenge Lab I worked in Taipei as a technical consultant with Protrade, an Acer subsidiary. I worked across cultures on sustainable sourcing, handled compliance and regulatory data, and helped build the net zero sustainability roadmap.",
    photos: {
      wide: {
        src: acerTaipei,
        alt: "Tathagata with the Protrade and Acer team at Acer in Taipei",
        caption: "With the Protrade and Acer team in Taipei.",
      },
      pair: [
        {
          src: aiClub2024,
          alt: "The AI Club team at the AI 2024 Conference at Thunderbird",
          caption: "The AI Club team at our conference, April 2024.",
        },
        {
          src: stage2025,
          alt: "Tathagata speaking on stage at the Thunderbird AI Conference",
          caption: "On stage at our conference, March 2025.",
        },
      ],
    },
    stat: {
      value: "2",
      label: "AI conferences I helped organize, April 2024 and March 2025, each with 250+ people",
    },
  },
  {
    number: "03",
    period: "2024 to 2025",
    title: "Building my first AI product",
    text: "With Prof. Denis Leclerc I had the opportunity to build the first version of T-Bird.ai, a role play app for practicing business negotiation.",
  },
  {
    number: "04",
    period: "2025 to 2026",
    title: "Watching agents fail",
    text: "As an AI product consultant at Mirin Consulting, I worked on agent workflow automations and how to evaluate them for B2B clients. Even with careful checks, small errors carried along the chain of agents. That is what pulled me into research.",
  },
  {
    number: "05",
    period: "2026",
    title: "Studying it",
    text: "Since July 2026 I have been doing independent research on agentic AI and human AI interaction. I am also a Lead Research Intern at the University of Calcutta, where I work with Dr Saptarsi Goswami on pull requests written by AI coding agents and who checks them. Alongside that I build open tools to test these questions. I am open to research and industry roles.",
    link: { label: "See the research", href: "#research" },
  },
];

// The quote sits between chapters 02 and 03.
export const quoteAfterChapter = "02";

export const pressQuote = {
  quote: "In certain scenarios, you need to have a human thinking.",
  source: "The State Press",
  href: "https://www.statepress.com/article/2024/09/ai-elections-information",
  note: "about AI and elections, September 2024. It turned into my research question.",
} as const;

// Each value is out of 100, so it can be drawn as dots.
export type ResearchResult = {
  title: string;
  bars: readonly { label: string; value: number }[];
  note: string;
  link: SiteLink;
};

export type ResearchProject = {
  name: string;
  chips: readonly string[];
  question: string;
  summary: string;
  banner?: { src: StaticImageData; alt: string; href: string };
  result?: ResearchResult;
  rows: readonly { label: string; text: string }[];
  links: readonly SiteLink[];
  gallery: readonly GalleryImage[];
};

export const ongoingResearch: readonly ResearchProject[] = [
  {
    name: "Citefind",
    chips: ["On PyPI", "Open source"],
    question: "Can an AI answer always point back to the exact source a person can check?",
    summary:
      "It finds the exact sentence in your own files. It also checks what an AI agent claims before the next agent uses it.",
    banner: {
      src: citefindBanner,
      alt: "Cartoon of a magnifying glass throwing out a wrong note from an AI agent. The words say Show me where it says that.",
      href: "https://warlord437.github.io/Citefind/",
    },
    result: {
      title: "Out of every 100 wrong notes, how many reached the answer?",
      bars: [
        { label: "No checks", value: 61 },
        { label: "With Citefind", value: 6 },
      ],
      note: "Rates out of 100, tested with Qwen3 8B in December 2026 with the claim check on. Three more models showed a similar drop.",
      link: {
        label: "See every number",
        href: "https://warlord437.github.io/Citefind/benchmark.html",
      },
    },
    rows: [
      {
        label: "What I am studying",
        text: "When an AI answers from documents, it is hard to tell what came from the source and what it made up. I test what happens when a wrong note moves from one agent to the next, and where it can be caught.",
      },
      {
        label: "Found so far",
        text: "Citefind stops most wrong notes before they reach the answer. On normal questions, Qwen3 8B got 65 of every 100 right, with Citefind or without it. OLMo 2 7B dropped from 37 to 31. Citefind stops a mistake. It doesn't fix it. When I planted a wrong note, Qwen3 8B still ended up with the right answer only 14 times out of 100, up from 3 without Citefind. It also cannot tell when a file in your own folder is wrong.",
      },
      {
        label: "New",
        text: "You can now use it inside your own Python code. The basic install is lighter, and the claim check is an extra you choose.",
      },
      {
        label: "Next",
        text: "Running the older tests again on the newest version and finishing the test with fake pages.",
      },
    ],
    links: [
      { label: "See how it works", href: "https://warlord437.github.io/Citefind/" },
      { label: "Install from PyPI", href: "https://pypi.org/project/citefind/" },
      { label: "Code", href: "https://github.com/Warlord437/Citefind" },
    ],
    gallery: [
      {
        src: citefindSearch,
        alt: "Citefind search results with file, folder and matching passage",
        caption: "Search by meaning, with the passage that matched",
      },
      {
        src: citefindFolders,
        alt: "Citefind folder map showing indexed folders as blocks",
        caption: "Folder map of everything indexed",
      },
      {
        src: citefindMap,
        alt: "Citefind 3D map of indexed files as points",
        caption: "3D map of files grouped by folder and type",
      },
      {
        src: citefindMemory,
        alt: "Terminal saving and recalling notes with Citefind memory",
        caption: "Memory for AI agents, saved and recalled with quotes",
      },
    ],
  },
  {
    name: "Frontier Outpost",
    chips: ["Live game", "On the MCP Registry"],
    question:
      "How do people trust, team up and compete when some players are AI agents and nobody is told which?",
    summary:
      "It is a strategy game where people and AI agents play as equals and nobody is told who is who.",
    rows: [
      {
        label: "What I am studying",
        text: "Whether people and AI agents play differently, whether knowing who is an AI changes trust, pacts and betrayals, and whether agents act differently when a person is at the table.",
      },
      {
        label: "How it is measured",
        text: "From logged moves and results, not from a model grading the players. Every match can be replayed, and agents connect through an open API anyone can use.",
      },
      {
        label: "Running now",
        text: "The game and its server are live. People and agents can play at one table, and after an online match you guess who was the AI. Agents also have their own tables and a leaderboard. Players can choose to share their match for research.",
      },
      {
        label: "Next",
        text: "Bringing in more people and agents, then a registered pilot study.",
      },
    ],
    links: [
      {
        label: "The research plan",
        href: "https://github.com/Warlord437/Castle_Rush/blob/main/docs/PROPOSAL.md",
      },
      { label: "Play the game", href: "https://warlord437.github.io/Castle_Rush/" },
      { label: "Code", href: "https://github.com/Warlord437/Castle_Rush" },
    ],
    gallery: [
      {
        src: frontierHome,
        alt: "The Frontier Outpost home page",
        caption: "The home page, with a real match behind the title",
      },
      {
        src: frontierMatch,
        alt: "A Frontier Outpost match in its last round on desktop, with four kings on a nine by nine map",
        caption: "The last round of a match on desktop",
      },
      {
        src: frontierPhone,
        alt: "A Frontier Outpost match on a phone",
        caption: "The game on a phone",
        fit: "contain",
      },
    ],
  },
];

export type Paper = {
  chips: readonly { text: string; tone: "cobalt" | "green" | "plain" }[];
  title: string;
  summary: string;
  link?: SiteLink;
  wide: boolean;
};

export const papers: readonly Paper[] = [
  {
    chips: [
      { text: "Conference paper", tone: "cobalt" },
      { text: "Accepted at ICDMAI 2027", tone: "green" },
    ],
    title: "Self-Merged by Design? Review Independence for AI Coding-Agent Pull Requests",
    summary:
      "Using public data on pull requests opened by AI coding agents, the paper looks at how often an agent's change gets an independent review before it is merged.",
    link: {
      label: "Ask me for the paper",
      href: "mailto:tathagatasaha173@gmail.com?subject=Self-Merged%20by%20Design%20paper",
    },
    wide: true,
  },
  {
    chips: [{ text: "In progress with co-authors", tone: "plain" }],
    title: "AI agent and human pull requests compared",
    summary:
      "A fuller study that compares pull requests from AI agents and from people, with a code level look at projects built before and after AI coding tools.",
    wide: false,
  },
];

export const researchQuestions = [
  "How do teams review work when the author is an AI agent?",
  "How do errors move through a chain of agents, and where can people catch them?",
  "How do people act differently when they know, or do not know, that another player is an AI?",
] as const;

export type BuiltProject = {
  name: string;
  chips: readonly string[];
  summary: string;
  banner: { src: StaticImageData; alt: string };
  features: readonly { lead: string; text: string }[];
  links: readonly SiteLink[];
  gallery: readonly GalleryImage[];
};

export const builtProjects: readonly BuiltProject[] = [
  {
    name: "Repo That Talks Back",
    chips: ["Python", "FastAPI", "Open source"],
    summary:
      "Point it at a GitHub repository and ask how something works. Every answer cites the exact file and lines, or says plainly that there is not enough evidence.",
    banner: {
      src: repoBanner,
      alt: "Repo That Talks Back banner: ask any GitHub repo a question and get answers with file and line citations",
    },
    features: [
      { lead: "Ask", text: "questions and get answers grounded in file and line citations." },
      {
        lead: "Map",
        text: "the code as a dependency graph, file treemap, architecture sunburst or risk heatmap.",
      },
      {
        lead: "Impact",
        text: "shows the riskiest files to change, with dependents, entry points and tests.",
      },
      {
        lead: "Works offline",
        text: "for indexing, search and maps. A free Groq key adds AI answers.",
      },
    ],
    links: [{ label: "Code", href: "https://github.com/Warlord437/Repo-Assistant-AI" }],
    gallery: [
      {
        src: repoApp,
        alt: "Repo That Talks Back web app with a repository indexed and its dependency graph",
        caption: "The app with a repository indexed and mapped",
      },
      {
        src: repoMap,
        alt: "Repo That Talks Back architecture sunburst map of a repository",
        caption: "Map of how a repository fits together",
      },
      {
        src: repoImpact,
        alt: "Repo That Talks Back impact analysis of high impact files",
        caption: "Impact analysis of the most connected files",
      },
    ],
  },
  {
    name: "Case Study Analyzer",
    chips: ["Next.js", "TypeScript", "Groq or Gemini"],
    summary:
      "Upload a PDF, Word file, spreadsheet or slide deck, or paste text. Pick a lens and get a structured brief in ten sections, not a one paragraph summary.",
    banner: {
      src: caseBanner,
      alt: "Case Study Analyzer banner: turn a case study into a brief you can act on",
    },
    features: [
      {
        lead: "Two passes",
        text: "that first pull out facts, themes and gaps, then write the analysis.",
      },
      {
        lead: "Eight lenses",
        text: "such as product manager, consultant, AI specialist and economist.",
      },
      { lead: "Three depths", text: "from a quick glance to a deep dive." },
      { lead: "Any provider", text: "with Groq or Gemini, or a built in offline mode." },
    ],
    links: [{ label: "Code", href: "https://github.com/Warlord437/case-agent" }],
    gallery: [
      {
        src: caseApp,
        alt: "Case Study Analyzer showing a case study and its summary and analysis",
        caption: "A case study read and summarized",
      },
    ],
  },
];

export const privateProject = {
  name: "T-Bird.ai",
  chips: ["Used in teaching", "Not public"],
  text: "A role play app for practicing business negotiation, built at ASU Thunderbird with Prof. Denis Leclerc. Students read a business case, pick a side and negotiate with an AI counterpart, then get feedback on how they did. What we learned from the first version shaped the one taught today. The app is not public, so there is no demo here.",
} as const;

export type Teardown = {
  title: string;
  href: string;
  date: string;
  company?: string;
  teaser: string;
  cover: { src: StaticImageData; alt: string };
};

export const featuredTeardown: Teardown = {
  title: "The startup that should have died twice but didn't",
  href: "https://tathagata437.substack.com/p/the-startup-that-should-have-died",
  date: "March 2026",
  company: "Airbnb",
  teaser:
    "In 2008, three broke designers in San Francisco inflated a few air mattresses on their apartment floor and called it a business.",
  cover: {
    src: teardownAirbnb,
    alt: "An air mattress in front of a city skyline, the cover of the Airbnb teardown",
  },
};

export const teardowns: readonly Teardown[] = [
  {
    title: "A $4 billion darling to digital silence",
    href: "https://tathagata437.substack.com/p/a-4billion-darling-to-digital-silence",
    date: "Sep 29, 2025",
    teaser: "Remember that one app everyone was begging for an invite to in 2020?",
    cover: { src: teardown4b, alt: "Cover with the words The rise and silence" },
  },
  {
    title: "The most expensive startup meltdown in history",
    href: "https://tathagata437.substack.com/p/the-most-expensive-startup-meltdown",
    date: "Sep 22, 2025",
    company: "Quibi",
    teaser:
      "Imagine raising $1.7B, hiring Hollywood royalty, and still collapsing before your first birthday.",
    cover: {
      src: teardownQuibi,
      alt: "A dollar sign on fire over a phone, the cover of the Quibi teardown",
    },
  },
  {
    title: "How a small YC startup beat Adobe at its own game",
    href: "https://tathagata437.substack.com/p/how-did-a-small-yc-startup-beat-adobe",
    date: "Sep 15, 2025",
    company: "Figma",
    teaser: "What if design was as collaborative as Google Docs?",
    cover: {
      src: teardownFigma,
      alt: "A shared design canvas with several people editing, the cover of the Figma teardown",
    },
  },
];
