// Researcher page content. One identity, one page: this mirrors the
// "Researcher" profile in Notion. Papers come from lib/writing.ts.
// Published papers and public projects only; confirm anything else with Julian first.
import type { ResumeEntry } from "@/lib/artist";

export const RESEARCHER_STATEMENT =
  "I study how people and AI make things together. My work covers creative tools, learning, and future interfaces such as brain-computer interfaces and mixed reality.";

export const RESEARCH_PROJECTS = [
  {
    title: "Co Cerebral",
    detail: "Designing AI learning tools that make reasoning visible",
    href: "/work/co-cerebral",
    src: "/thumbnails/co-cerebral.jpg",
  },
  {
    title: "Poetic Form",
    detail: "How can a poem's mood become a navigable spatial form?",
    href: "/work/poeticform",
    src: "/thumbnails/poeticform.jpg",
  },
  {
    title: "Synco-E",
    detail: "How will brain-computer interfaces shape our brains in the future?",
    href: "/work/syncoe",
    src: "/thumbnails/syncoe.jpg",
  },
];

export const RESEARCHER_BACKGROUND: { heading: string; entries: ResumeEntry[] }[] = [
  {
    heading: "Education",
    entries: [
      { year: "2025", title: "MDes Design Futures", detail: "Royal College of Art, London" },
      { year: "2024", title: "BA Digital Media", detail: "Sichuan Fine Arts Institute, Chongqing" },
    ],
  },
  {
    heading: "Press",
    entries: [
      {
        year: "2026",
        title: "The Guardian",
        detail: "How art school creators are adapting to the age of AI",
        href: "/press/guardian-ai-art-school",
      },
    ],
  },
];
